Unicode true
ManifestDPIAware true
RequestExecutionLevel user
SetCompressor /SOLID lzma
SetCompressorDictSize 32
CRCCheck force
!include "MUI2.nsh"
!include "x64.nsh"
!include "WinVer.nsh"
!include "version.nsh"

!define PRODUCT "FX CW Calculator"
!define APPKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\CWOfflineCalculator"
!define MUI_ICON "fx.ico"
!define MUI_UNICON "fx.ico"
Name "FX CW Calculator"
OutFile "CWOffline-x64.exe"
InstallDir "$LOCALAPPDATA\Programs\CWOfflineCalculator"
ShowInstDetails show
VIProductVersion "${VERSION}.0"
VIAddVersionKey "ProductName" "FX CW Calculator"
VIAddVersionKey "ProductVersion" "${VERSION}"
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "FileDescription" "FX CW Calculator x64 Installer"
VIAddVersionKey "LegalCopyright" "Unofficial calculator simulator"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN "$INSTDIR\FXCW.exe"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
!insertmacro MUI_LANGUAGE "SimpChinese"
!insertmacro MUI_LANGUAGE "TradChinese"

!macro CheckClosed
  IfFileExists "$INSTDIR\FXCW.exe" 0 notInUse
  System::Call 'kernel32::CreateFileW(w "$INSTDIR\FXCW.exe", i 0x40000000, i 0, p 0, i 3, i 0, p 0) p.r0'
  StrCmp $0 -1 busy
  System::Call 'kernel32::CloseHandle(p r0)'
  Goto notInUse
  busy:
    MessageBox MB_OK|MB_ICONEXCLAMATION "Please close FX CW Calculator before continuing." /SD IDOK
    Abort
  notInUse:
!macroend

Function .onInit
  ${IfNot} ${RunningX64}
  ${OrIfNot} ${AtLeastWin10}
    MessageBox MB_OK|MB_ICONEXCLAMATION "Windows 10/11 x64 required." /SD IDOK
    Abort
  ${EndIf}
  !insertmacro CheckClosed
FunctionEnd

Function un.onInit
  !insertmacro CheckClosed
FunctionEnd

Section "Calculator"
  SetShellVarContext current
  SetRegView 64
  SetOutPath "$INSTDIR"
  SetOverwrite on
  File /r "payload\*"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortcut "$SMPROGRAMS\FX CW Calculator.lnk" "$INSTDIR\FXCW.exe"
  CreateShortcut "$DESKTOP\FX CW Calculator.lnk" "$INSTDIR\FXCW.exe"
  WriteRegStr HKCU "${APPKEY}" "DisplayName" "${PRODUCT}"
  WriteRegStr HKCU "${APPKEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${APPKEY}" "DisplayIcon" "$INSTDIR\FXCW.exe"
  WriteRegStr HKCU "${APPKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${APPKEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
  WriteRegDWORD HKCU "${APPKEY}" "NoRepair" 1
  WriteRegDWORD HKCU "${APPKEY}" "NoModify" 1
  WriteRegDWORD HKCU "${APPKEY}" "EstimatedSize" ${SIZEKB}
SectionEnd

Section "Uninstall"
  SetShellVarContext current
  SetRegView 64
  Delete "$SMPROGRAMS\FX CW Calculator.lnk"
  Delete "$DESKTOP\FX CW Calculator.lnk"
  !include "remove.nsh"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "${APPKEY}"
SectionEnd
