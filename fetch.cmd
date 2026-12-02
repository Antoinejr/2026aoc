@echo off

setlocal

if "%~1"=="" (
set /a "DAY=%date:~0,2%"
) else (
set "DAY=%~1"
)

if %DAY% GTR 12 (
    echo "Its over XD"
    exit /b
)

set "AOC_SESSION=53616c7465645f5fbd53bd4c6871a64206498e6fee62e92326b928320a5a6524bf55f8e98fb96ef2abb5f616bb2ee4418bacebf9ebc66cdab978707445e126e3"

if not exist "aoc_%DAY%" (
    mkdir aoc_%DAY%
)

curl -f -s -S -L -b "session=%AOC_SESSION%" "https://adventofcode.com/2026/day/%DAY%/input" -o "aoc_%DAY%/input.txt"

if errorlevel 1 (
    echo Failed to download AoC input.
    exit /b 1
)

echo Downloaded Day %DAY% input successfully!

endlocal
