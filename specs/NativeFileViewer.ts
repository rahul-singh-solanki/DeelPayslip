import { TurboModuleRegistry } from "react-native" 
import type { TurboModule } from "react-native"

export interface Spec extends TurboModule {
  openFile: (filePath: string, fileType: string) => Promise<void>;
}

export default TurboModuleRegistry.getEnforcing<Spec>(
  "NativeFileViewer"
)