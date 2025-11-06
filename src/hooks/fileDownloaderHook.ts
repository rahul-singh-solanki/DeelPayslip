import { useCallback, useState } from 'react'
import { Alert, PermissionsAndroid, Platform } from 'react-native'
import RNFS from 'react-native-fs'

import { isAndroid } from 'utils/Platform'
import { StringConstants } from 'utils/StringConstants'
import NativeFileViewer from '../../specs/NativeFileViewer'

type FilePathInfoFunc = (file: string, downloadDir: string) => FilePathInfo

const DOWNLOAD_PATH = isAndroid ? RNFS.DownloadDirectoryPath : RNFS.DocumentDirectoryPath

const requestStoragePermission = async () => {
  if (isAndroid) {
    try {
      if (Number(Platform.Version) >= 33) {
        return true
      }
      
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: StringConstants.STORAGE_PERMISSION,
          message: StringConstants.STORAGE_PERMISSON_TO_DOWNLOAD_FILE,
          buttonNeutral: StringConstants.ASK_ME_LATER,
          buttonNegative: StringConstants.CANCEL,
          buttonPositive: StringConstants.OK,
        }
      )
      return granted === PermissionsAndroid.RESULTS.GRANTED
    } catch (err) {
      console.warn('Permission error:', err)
      return false
    }
  }
  return true
}

export const useFileDownloader = () => {
  const [isLoading, setLoading] = useState(false)
  const [hasPermission, setHasPermission] = useState(false)

  const checkAndRequestPermission = useCallback(async () => {
    try {
      const granted = await requestStoragePermission()
      setHasPermission(granted)
    } catch (err) {
      console.error(err)
      Alert.alert(StringConstants.PERMISSION_ERROR, StringConstants.PERMISSION_REQUEST_FAILED)
    }
  }, [])

  const getSampleFileName = useCallback((fileName: string) => {
    const [, extension] = fileName.split('.')
    let sampleFile = "sample.png"
    if (extension === 'pdf') {
      sampleFile = "sample.pdf"
    }
    return isAndroid ? sampleFile : RNFS.MainBundlePath + "/" + sampleFile
  }, [])

  const getSampleExists = useCallback(async (fileName: string) => {
    let sampleFile = getSampleFileName(fileName)
    if (isAndroid) {
      return await RNFS.existsAssets(sampleFile)
    } else {
      return await RNFS.exists(sampleFile)
    }
  }, [getSampleFileName])

  const getIsFileAlreadyDownloaded = useCallback(async (fileInfo: FilePathInfo) => {
    return await RNFS.exists(fileInfo.absolutePath)
  }, [])

  const computeFilePathData = useCallback<FilePathInfoFunc>((file, downloadDir) => {
    const filePathArray = file.split('/') 
    const fileName = filePathArray.pop() ?? ''
    const directoryPath = DOWNLOAD_PATH + "/" + filePathArray.join('/')
    const absolutePath = downloadDir + '/' + file
    return { fileName, relativePath: file, absolutePath, directoryPath }
  }, [])

  const createDirForFilePath = useCallback(async (directoryPath: string) => {
    try {
      const dirExist = await RNFS.exists(directoryPath)
      if (!dirExist) {
        await RNFS.mkdir(directoryPath)
      }
    } catch (err) {
      console.error('Directory creation error:', err) 
    }
  }, [])

  const copySampleFileToDestination = useCallback(async (fileInfo: FilePathInfo) => {
    try {
      let fileName = getSampleFileName(fileInfo.fileName)
      if (isAndroid) {
        await RNFS.copyFileAssets(fileName, fileInfo.absolutePath)
      } else {
        await RNFS.copyFile(fileName, fileInfo.absolutePath)
      }
    } catch (err) {
      throw err
    }
  }, [getSampleFileName])

  const downloadFile = useCallback(async (fileUrl: string) => {
    if (isLoading) return
    try {
      setLoading(true)
      if (!hasPermission) {
        await checkAndRequestPermission()
      }
      const filePathData = computeFilePathData(fileUrl, DOWNLOAD_PATH)
      let sampleFileExists = await getSampleExists(filePathData.fileName)
      if (sampleFileExists) {
        const isFileAlreadyDownloaded = await getIsFileAlreadyDownloaded(filePathData)
        if (!isFileAlreadyDownloaded) {
          await createDirForFilePath(filePathData.directoryPath)
          await copySampleFileToDestination(filePathData)
        }
        Alert.alert(
          StringConstants.DOWNLOAD_SUCCESS, 
          `${StringConstants.FILE_DOWNLOADED_TO_LOCATION}${filePathData.absolutePath}`, 
          [
            { 
              text: StringConstants.OK, 
              style: 'default'
            },
            {
              text: StringConstants.PREVIEW,
              onPress: function() {
                  let mime = filePathData.fileName.endsWith('.pdf') ? 'application/pdf' : 'image/*'
                  NativeFileViewer.openFile(`${filePathData.absolutePath}`, mime)
                  .then(() => {
                    console.log("Opned file successfully")
                  }).catch((err: Error) => {
                    console.log(err)
                  })
              }
            }
        ]
        )
      } else {
        Alert.alert(StringConstants.FILE_NOT_FOUND, StringConstants.FILE_DOESNT_EXIST_IN_ASSETS)
      }
    } catch (err) {
      Alert.alert(StringConstants.DOWNLOAD_ERROR, StringConstants.SOMETHING_WENT_WRONG_WHILE_DOWNLOADING)
      console.log(err)
    } finally {
      setLoading(false)
    }
  }, [
    checkAndRequestPermission,
    computeFilePathData,
    copySampleFileToDestination,
    createDirForFilePath,
    getIsFileAlreadyDownloaded,
    getSampleExists,
    hasPermission,
    isLoading
  ])

  return { isLoading, downloadFile }
}