@echo off
REM ============================================================================
REM Remotion Video Render Script for Nur Abdullah Kholiq Portfolio
REM ============================================================================
REM Usage: 
REM   render.cmd opening      - Render opening video only
REM   render.cmd film         - Render film showcase only  
REM   render.cmd all          - Render both videos
REM   render.cmd preview      - Launch Remotion Studio
REM ============================================================================

setlocal enabledelayedexpansion

echo.
echo ============================================================================
echo   REMOTION VIDEO RENDER SCRIPT
echo   Portfolio: Nur Abdullah Kholiq
echo ============================================================================
echo.

REM Check if argument provided
if "%1"=="" (
    echo Usage: render.cmd [opening^|film^|all^|preview]
    echo.
    echo   opening   - Render 15-second opening video
    echo   film      - Render 32-second full film showcase
    echo   all       - Render both videos sequentially
    echo   preview   - Launch Remotion Studio for editing
    echo.
    exit /b 1
)

REM Check if node_modules exists
if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo ERROR: npm install failed
        exit /b 1
    )
)

REM Execute requested command
if "%1"=="opening" (
    echo [RENDER] Starting Portfolio Opening render...
    echo.
    echo Expected output: out\portfolio-opening.mp4 (15-20 MB, 15 seconds)
    echo Expected time: 2-3 minutes
    echo.
    call npm run render:opening
    goto :success
)

if "%1"=="film" (
    echo [RENDER] Starting Portfolio Film Showcase render...
    echo.
    echo Expected output: out\portfolio-film.mp4 (45-60 MB, 32 seconds)
    echo Expected time: 5-8 minutes
    echo.
    call npm run render:film
    goto :success
)

if "%1"=="all" (
    echo [RENDER] Starting full batch render...
    echo.
    echo This will render both videos sequentially.
    echo Expected total time: 10-15 minutes
    echo.
    call npm run render:all
    goto :success
)

if "%1"=="preview" (
    echo [STUDIO] Launching Remotion Studio...
    echo.
    echo Studio will open at: http://localhost:3000
    echo Features:
    echo   - Live preview with HMR
    echo   - Timeline scrubbing
    echo   - Frame-accurate timing
    echo   - Props editor
    echo.
    call npm run studio
    goto :success
)

REM Invalid argument
echo ERROR: Unknown command "%1"
echo Use: render.cmd [opening^|film^|all^|preview]
exit /b 1

:success
echo.
echo ============================================================================
if "%1"=="preview" (
    echo Studio launched successfully!
) else (
    echo Render complete!
    if exist "out\*.mp4" (
        echo.
        echo Output files created:
        for %%f in (out\*.mp4) do (
            echo   - %%f
        )
    )
)
echo ============================================================================
echo.
exit /b 0
