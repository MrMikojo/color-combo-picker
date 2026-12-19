# Mecha World Max — random color combo (PowerShell)
# Reads assets/textures/mechs/wada/colors.json and prints one random combo.
# No Node.js required — runs on any Windows PC with PowerShell.

$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$colorsFile = Join-Path $scriptDir "..\assets\textures\mechs\wada\colors.json"
$colorsFile = Resolve-Path $colorsFile

$data = Get-Content $colorsFile -Raw | ConvertFrom-Json

# Build sorted array of colors and a lookup hashtable by index
$keys = ($data.PSObject.Properties.Name | ForEach-Object { [int]$_ }) | Sort-Object
$colors = @()
$lookup = @{}
foreach ($k in $keys) {
    $c = $data[$k.ToString()]
    $c.idx = $k
    $colors += $c
    $lookup[$k] = $c
}

$PREFIXES = @(
    'Neon','Chrome','Void','Solar','Lunar','Cyber','Titan','Omega','Apex',
    'Prime','Flux','Vector','Steel','Ghost','Phantom','Shadow','Ember',
    'Frost','Blaze','Crimson','Azure','Obsidian','Quantum','Nebula','Prism',
    'Rift','Nova','Zenith','Cobalt','Vanta','Astral','Echo','Overdrive',
    'Rogue','Sentinel','Vanguard','Wraith','Spark','Flare'
)
$CORES = @(
    'Core','Drive','Node','Pulse','Circuit','Frame','Chassis','Module',
    'Kit','Set','Scheme','Palette','Loadout','Rig','Armor','Hull',
    'Plating','Coating','Finish','Trim','Accent','Striping','Livery'
)
$SUFFIXES = @(
    'MK-I','MK-II','MK-III','MK-IV','Class-A','Class-B','Class-C',
    'Series','Edition','Variant','Spec','Trim','Package','Bundle'
)

function Get-RandomItem($arr) {
    return $arr[(Get-Random -Maximum $arr.Count)]
}

function New-LootName {
    return (Get-RandomItem $PREFIXES) + ' ' + (Get-RandomItem $CORES) + ' ' + (Get-RandomItem $SUFFIXES)
}

function Format-Color($c) {
    return "$($c.name) (#$($c.hex.Replace('#','')))"
}

function Show-Credits {
    Write-Host ""
    Write-Host "========================================"
    Write-Host "  MrMikojo's Color Combo Picker"
    Write-Host "========================================"
    Write-Host ""
    Write-Host "Palette sources:"
    Write-Host "  - The Japanese Dictionary of Color Combinations (Sawada)"
    Write-Host "  - Atari 8-Bit Family GTIA Palette (lospec.com/palette-list/atari-8-bit-family-gtia)"
    Write-Host ""
}

function Show-Combo {
    param($pick)

    $base = $pick.base
    $comboColors = $pick.comboColors
    $lootName = New-LootName

    $allColors = @($base) + $comboColors

    Write-Host ""
    Write-Host "Combo Name:  $lootName"
    Write-Host "Colors:"
    foreach ($c in $allColors) {
        Write-Host "  - $(Format-Color $c)"
    }
    Write-Host ""
}

function Wait-Key {
    Write-Host "Press ENTER for another combo, or ESC to close: " -NoNewline
    $key = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    if ($key.VirtualKeyCode -eq 27) {  # ESC
        return "esc"
    }
    return "enter"
}

Show-Credits

while ($true) {
    Write-Host "Combo size (1 = random, 2-8 = exact total colors): " -NoNewline
    $answer = Read-Host
    $parsed = [int]::TryParse($answer.Trim(), [ref]0)

    if (-not $parsed -or ($n -ne 1 -and ($n -lt 2 -or $n -gt 8))) {
        Write-Host "Please enter 1, or 2 through 8."
        continue
    }

    $n = $parsed

    $candidates = @()
    foreach ($c in $colors) {
        $comboIdxs = @()
        foreach ($i in $c.combinations) {
            $ii = [int]$i
            if ($lookup.ContainsKey($ii)) {
                $comboIdxs += $ii
            }
        }
        $comboColors = @()
        foreach ($ii in $comboIdxs) {
            $comboColors += $lookup[$ii]
        }
        $candidates += @{
            base = $c
            comboColors = $comboColors
            total = 1 + $comboColors.Count
        }
    }

    if ($n -eq 1) {
        $pool = $candidates
    } else {
        $pool = $candidates | Where-Object { $_.total -eq $n }
    }

    if ($pool.Count -eq 0) {
        Write-Host "No combos with $n total colors found in this file."
        continue
    }

    $pick = $pool | Get-Random
    Show-Combo $pick

    $result = Wait-Key
    if ($result -eq "esc") {
        Write-Host ""
        break
    }
    Write-Host ""
}

Write-Host "Closed."
