Target amd64-unicode
RequestExecutionLevel user
Name "学无止境"
OutFile "${OUTPUT}"
InstallDir "$LOCALAPPDATA\Programs\StudySpace"
Icon "${SOURCE}\study.ico"
UninstallIcon "${SOURCE}\study.ico"
SetCompressor zlib
VIProductVersion "1.0.${BUILD}.0"
VIAddVersionKey "ProductName" "学无止境"
VIAddVersionKey "CompanyName" "GNIKMORNINGSTAR"
VIAddVersionKey "FileDescription" "学无止境 · Windows x64 本机安装"
VIAddVersionKey "FileVersion" "1.0.${BUILD}"
VIAddVersionKey "LegalCopyright" "GNIKMORNINGSTAR"
!include "MUI2.nsh"
!include "x64.nsh"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN "$INSTDIR\app\StudySpace.exe"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "SimpChinese"
!define REG "Software\Microsoft\Windows\CurrentVersion\Uninstall\GNIKMORNINGSTAR.StudySpace"

Function .onInit
  ${IfNot} ${RunningX64}
    MessageBox MB_OK|MB_ICONSTOP "需要 64 位 Windows。"
    Abort
  ${EndIf}
FunctionEnd

Section
  SetShellVarContext current
  SetRegView 64
  SetOutPath "$INSTDIR"
  ; The user's ledger and Windows-protected credentials live outside INSTDIR.
  IfFileExists "$INSTDIR\app\StudySpace.exe" 0 stage
    RMDir /r "$INSTDIR\app.previous"
    ClearErrors
    Rename "$INSTDIR\app" "$INSTDIR\app.previous"
    IfErrors busy
  stage:
  SetOutPath "$INSTDIR\app"
  SetOverwrite on
  ClearErrors
  File /r "${SOURCE}\*"
  IfErrors failed
  SetOutPath "$INSTDIR"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortCut "$SMPROGRAMS\学无止境.lnk" "$INSTDIR\app\StudySpace.exe" "" "$INSTDIR\app\study.ico"
  CreateShortCut "$DESKTOP\学无止境.lnk" "$INSTDIR\app\StudySpace.exe" "" "$INSTDIR\app\study.ico"
  WriteRegStr HKCU "${REG}" "DisplayName" "学无止境"
  WriteRegStr HKCU "${REG}" "DisplayVersion" "1.0.${BUILD}"
  WriteRegStr HKCU "${REG}" "DisplayIcon" "$INSTDIR\app\study.ico"
  WriteRegStr HKCU "${REG}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${REG}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
  WriteRegDWORD HKCU "${REG}" "NoModify" 1
  WriteRegDWORD HKCU "${REG}" "NoRepair" 1
  RMDir /r "$INSTDIR\app.previous"
  Goto done
  failed:
    SetOutPath "$INSTDIR"
    RMDir /r "$INSTDIR\app"
    Rename "$INSTDIR\app.previous" "$INSTDIR\app"
    MessageBox MB_OK|MB_ICONSTOP "安装未完成，请检查磁盘空间后重试。"
    Abort
  busy:
    MessageBox MB_OK|MB_ICONSTOP "请退出学无止境，再重新运行安装包。"
    Abort
  done:
SectionEnd

Section "Uninstall"
  SetShellVarContext current
  SetRegView 64
  Delete "$DESKTOP\学无止境.lnk"
  Delete "$SMPROGRAMS\学无止境.lnk"
  DeleteRegKey HKCU "${REG}"
  RMDir /r "$INSTDIR\app"
  RMDir /r "$INSTDIR\app.previous"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
SectionEnd
