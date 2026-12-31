# PowerShell 7. Run once per archive. Only extract the exact, pinned package.
param(
    [Parameter(Mandatory)][string]$Archive,
    [Parameter(Mandatory)][ValidateSet('local','drive','backup')][string]$Source
)
$ErrorActionPreference = 'Stop'
$zipHash = '46B777AB6DC9FDA455884E9DCB82195AFD1F7ECEE4D6A8EFCB5A120D06EF7912'
$manifestHash = 'A9BF25FFB316AF32AEF3F552B54540942EBED8021B7F23372B5EA56DD08E4917'
function Assert-FileDigest([string]$Path, [string]$Expected) {
    if ((Get-FileHash -Algorithm SHA256 -LiteralPath $Path).Hash -ne $Expected) {
        throw "SHA-256 mismatch $Path"
    }
}
$archivePath = (Resolve-Path -LiteralPath $Archive).Path
Assert-FileDigest $archivePath $zipHash
Assert-FileDigest "$PSScriptRoot/manifest.csv" $manifestHash
$root = Join-Path ([IO.Path]::GetDirectoryName($archivePath)) ("restore-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $root | Out-Null
Expand-Archive -LiteralPath $archivePath -DestinationPath $root
Assert-FileDigest "$root/manifest.csv" $manifestHash
$rows = Import-Csv "$root/manifest.csv"
$pngs = Get-ChildItem -File -Recurse -Filter '*.png' -LiteralPath $root
if ($rows.Count -ne 118 -or $pngs.Count -ne 118 -or ($rows.path | Sort-Object -Unique).Count -ne 118) {
    throw 'Expected 118 unique manifest entries and PNGs'
}
$expected = @{'4a-4c'=70; '5'=48}
foreach ($task in '4a-4c','5') {
    $items = Import-Csv "$root/$task/manifest.csv"
    if ($items.Count -ne $expected[$task]) { throw "Incorrect count for $task" }
    foreach ($item in $items) {
        $relative = "$task/" + $item.path
        $entry = @($rows | Where-Object path -CEQ $relative)
        if ($entry.Count -ne 1 -or $entry[0].task -ne $task -or $entry[0].sha256 -ne $item.sha256 -or
            $entry[0].bytes -ne $item.bytes -or (Get-Item -LiteralPath "$root/$relative").Length -ne [long]$item.bytes) {
            throw "Manifest mismatch $relative"
        }
        Assert-FileDigest "$root/$relative" $item.sha256
    }
    "$task $($items.Count)/$($expected[$task]) PNG matched, manifest.csv SHA256 $((Get-FileHash "$root/$task/manifest.csv" -Algorithm SHA256).Hash)"
}
"$(Get-Date -Format o) PASS $Source $([IO.Path]::GetFileName($archivePath)) PowerShell $($PSVersionTable.PSVersion)"
"Archive SHA256 $zipHash"
"manifest.csv SHA256 $manifestHash"
"Fresh extraction $([IO.Path]::GetFileName($root)), PNG $($pngs.Count)/118, $([long]($rows | Measure-Object bytes -Sum).Sum) bytes, SHA256 and lengths matched"
