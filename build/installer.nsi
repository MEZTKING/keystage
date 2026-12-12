; Keystage installer (per-user, no admin rights needed)
; Build: node build/make-filelist.js && makensis -DVERSION=x.y.z build/installer.nsi
Unicode true
ManifestDPIAware true
SetCompressor /SOLID lzma
!include "MUI2.nsh"
!include "FileFunc.nsh"
!include "LogicLib.nsh"

!define APP "Keystage"
!ifndef VERSION
  !define VERSION "1.10.0"
!endif
!define EXE "Keystage.exe"
!define UNEXE "Uninstall Keystage.exe"
!define REGKEY "Software\Keystage"
!define UNKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\Keystage"

Name "${APP}"
OutFile "..\dist\Keystage-Setup-${VERSION}.exe"
InstallDir "$LOCALAPPDATA\Programs\Keystage"
InstallDirRegKey HKCU "${REGKEY}" "InstallDir"
RequestExecutionLevel user
BrandingText "Keystage ${VERSION}"
VIProductVersion "${VERSION}.0"
VIAddVersionKey "ProductName" "Keystage"
VIAddVersionKey "FileDescription" "Keystage installer"
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "ProductVersion" "${VERSION}"
VIAddVersionKey "LegalCopyright" "Keystage"

!define MUI_ICON "icon.ico"
!define MUI_UNICON "icon.ico"
!define MUI_ABORTWARNING
!define MUI_DIRECTORYPAGE_TEXT_TOP "Keystage will be installed in the folder below. Choose an empty folder or a new one; a folder that already holds other files can't be used, so nothing of yours is ever overwritten or removed on uninstall."
!define MUI_STARTMENUPAGE_REGISTRY_ROOT "HKCU"
!define MUI_STARTMENUPAGE_REGISTRY_KEY "${REGKEY}"
!define MUI_STARTMENUPAGE_REGISTRY_VALUENAME "StartMenuFolder"
!define MUI_STARTMENUPAGE_DEFAULTFOLDER "Keystage"
!define MUI_FINISHPAGE_RUN "$INSTDIR\${EXE}"
!define MUI_FINISHPAGE_RUN_TEXT "Start Keystage now"

Var SM
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_STARTMENU App $SM
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"

; Waits until Keystage.exe in DIR is not running (a running exe cannot be opened for writing).
!macro WaitNotRunning DIR
  StrCpy $8 0
  ${Do}
    ${IfNot} ${FileExists} "${DIR}\${EXE}"
      ${Break}
    ${EndIf}
    ClearErrors
    FileOpen $9 "${DIR}\${EXE}" a
    ${IfNot} ${Errors}
      FileClose $9
      ${Break}
    ${EndIf}
    ; a silent update waits up to 20 s for Keystage to finish closing
    ${If} ${Silent}
      IntOp $8 $8 + 1
      ${If} $8 < 40
        Sleep 500
        ${Continue}
      ${EndIf}
    ${EndIf}
    MessageBox MB_RETRYCANCEL|MB_ICONEXCLAMATION "Keystage is running. Close it, then press Retry." /SD IDCANCEL IDRETRY +2
    Quit
  ${Loop}
!macroend

Function .onVerifyInstDir
  ; Allow: a folder that doesn't exist yet, an empty folder, or an existing Keystage install.
  IfFileExists "$INSTDIR\${EXE}" ok
  ClearErrors
  FindFirst $0 $1 "$INSTDIR\*.*"
  ${If} ${Errors}
    Goto ok
  ${EndIf}
  ${DoWhile} $1 != ""
    ${If} $1 != "."
    ${AndIf} $1 != ".."
      FindClose $0
      Abort
    ${EndIf}
    FindNext $0 $1
  ${Loop}
  FindClose $0
  ok:
FunctionEnd

Section "Keystage" SecMain
  SectionIn RO
  !insertmacro WaitNotRunning "$INSTDIR"
  SetOutPath "$INSTDIR"
  ; Upgrade: remove the previous version's files (only those Keystage installs).
  ${If} ${FileExists} "$INSTDIR\${EXE}"
    !include "uninstall-files.nsh"
  ${EndIf}
  File /r "..\dist\win-unpacked\*.*"
  WriteUninstaller "$INSTDIR\${UNEXE}"

  CreateShortCut "$DESKTOP\Keystage.lnk" "$INSTDIR\${EXE}" "" "$INSTDIR\${EXE}" 0
  !insertmacro MUI_STARTMENU_WRITE_BEGIN App
    CreateDirectory "$SMPROGRAMS\$SM"
    CreateShortCut "$SMPROGRAMS\$SM\Keystage.lnk" "$INSTDIR\${EXE}" "" "$INSTDIR\${EXE}" 0
    CreateShortCut "$SMPROGRAMS\$SM\Uninstall Keystage.lnk" "$INSTDIR\${UNEXE}"
  !insertmacro MUI_STARTMENU_WRITE_END

  ; .ksproj files open in Keystage
  WriteRegStr HKCU "Software\Classes\.ksproj" "" "Keystage.Song"
  WriteRegStr HKCU "Software\Classes\Keystage.Song" "" "Keystage song"
  WriteRegStr HKCU "Software\Classes\Keystage.Song\DefaultIcon" "" "$INSTDIR\${EXE},0"
  WriteRegStr HKCU "Software\Classes\Keystage.Song\shell\open\command" "" '"$INSTDIR\${EXE}" "%1"'
  System::Call 'shell32::SHChangeNotify(i 0x08000000, i 0, p 0, p 0)'

  WriteRegStr HKCU "${REGKEY}" "InstallDir" "$INSTDIR"
  WriteRegStr HKCU "${UNKEY}" "DisplayName" "Keystage"
  WriteRegStr HKCU "${UNKEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UNKEY}" "Publisher" "Keystage"
  WriteRegStr HKCU "${UNKEY}" "DisplayIcon" "$INSTDIR\${EXE}"
  WriteRegStr HKCU "${UNKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNKEY}" "UninstallString" '"$INSTDIR\${UNEXE}"'
  WriteRegDWORD HKCU "${UNKEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNKEY}" "NoRepair" 1
  ${GetSize} "$INSTDIR" "/S=0K" $0 $1 $2
  WriteRegDWORD HKCU "${UNKEY}" "EstimatedSize" $0

  ; started by the in-app updater: open Keystage again once installed
  ${GetParameters} $R0
  ClearErrors
  ${GetOptions} $R0 "/RELAUNCH" $R1
  ${IfNot} ${Errors}
    Exec '"$INSTDIR\${EXE}"'
  ${EndIf}
SectionEnd

Function un.onInit
  ${IfNot} ${FileExists} "$INSTDIR\${EXE}"
    MessageBox MB_ICONSTOP "Keystage was not found in $INSTDIR, so nothing was removed." /SD IDOK
    Abort
  ${EndIf}
  !insertmacro WaitNotRunning "$INSTDIR"
FunctionEnd

Section "Uninstall"
  ; Remove only what the installer put there, then the folder if it is now empty.
  !include "uninstall-files.nsh"
  Delete "$INSTDIR\${UNEXE}"
  RMDir "$INSTDIR"

  Delete "$DESKTOP\Keystage.lnk"
  !insertmacro MUI_STARTMENU_GETFOLDER App $SM
  ${If} $SM != ""
    Delete "$SMPROGRAMS\$SM\Keystage.lnk"
    Delete "$SMPROGRAMS\$SM\Uninstall Keystage.lnk"
    RMDir "$SMPROGRAMS\$SM"
  ${EndIf}

  ReadRegStr $0 HKCU "Software\Classes\.ksproj" ""
  ${If} $0 == "Keystage.Song"
    DeleteRegKey HKCU "Software\Classes\.ksproj"
  ${EndIf}
  DeleteRegKey HKCU "Software\Classes\Keystage.Song"
  DeleteRegKey HKCU "${UNKEY}"
  DeleteRegKey HKCU "${REGKEY}"
  System::Call 'shell32::SHChangeNotify(i 0x08000000, i 0, p 0, p 0)'
  ; Songs you saved and your settings (in %APPDATA%\Keystage) are kept.
SectionEnd
