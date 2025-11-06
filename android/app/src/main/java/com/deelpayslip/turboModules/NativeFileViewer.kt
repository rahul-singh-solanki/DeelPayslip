package com.deelpayslip.turboModules

import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import android.os.Environment
import android.util.Log
import androidx.core.content.FileProvider
import com.deelpayslip.NativeFileViewerSpec
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import java.io.File

class NativeFileViewer(val reactContext: ReactApplicationContext): NativeFileViewerSpec(reactContext) {
    override fun openFile(
        filePath: String,
        fileType: String,
        promise: Promise
    ) {
        Log.d("Rahul:", Environment.getExternalStorageDirectory().absolutePath)
        val file = File(filePath)
        val fileUri = FileProvider.getUriForFile(reactContext, reactContext.packageName + ".provider", file)
        val target = Intent(Intent.ACTION_VIEW).apply {
            setDataAndType(fileUri, fileType)
            setFlags(Intent.FLAG_ACTIVITY_NO_HISTORY)
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        }
        val intent = Intent.createChooser(target, "Open File").apply {
            setFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        try {
            reactContext.startActivity(intent)
            promise.resolve(Unit)
        } catch (e: ActivityNotFoundException) {
            promise.reject(e)
        }
    }

    companion object {
        const val NAME = "NativeFileViewer"
    }
}