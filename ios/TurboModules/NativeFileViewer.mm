//
//  NativeFileViewer.m
//  DeelPayslip
//
//  Created by Rahul Singh Solanki on 06/11/25.
//

#import "NativeFileViewer.h"
#import <UIKit/UIKit.h>

@interface NativeFileViewer()

@end

@implementation NativeFileViewer

+ (NSString *)moduleName {
  return @"NativeFileViewer";
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:(const facebook::react::ObjCTurboModule::InitParams &)params {
  return std::make_shared<facebook::react::NativeFileViewerSpecJSI>(params);
}

- (void)openFile:(nonnull NSString *)filePath fileType:(nonnull NSString *)fileType resolve:(nonnull RCTPromiseResolveBlock)resolve reject:(nonnull RCTPromiseRejectBlock)reject {
  @try {
    NSURL *url = [NSURL fileURLWithPath:filePath];
    if (url != nil) {
      [[UIApplication sharedApplication] openURL:url options:@{} completionHandler:^(BOOL success) {
        if (success) {
          resolve(@"");
        } else {
          NSError *error = [NSError errorWithDomain:@"NativeFileViewer" code:1 userInfo:@{NSLocalizedDescriptionKey: @"Failed to open file"}];
          reject(@"OPEN_FAILED", @"Failed to open file", error);
        }
      }];
    } else {
      NSError *error = [NSError errorWithDomain:@"NativeFileViewer" code:2 userInfo:@{NSLocalizedDescriptionKey: @"Invalid file URL"}];
      reject(@"INVALID_URL", @"Invalid file URL", error);
    }
  }
  @catch (NSException *exception) {
    NSError *error = [NSError errorWithDomain:@"NativeFileViewer" code:3 userInfo:@{NSLocalizedDescriptionKey: exception.reason ?: @"Unknown exception"}];
    reject(@"EXCEPTION", exception.reason, error);
  }
}

@end

