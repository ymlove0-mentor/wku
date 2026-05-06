[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$addresses = @(
  "익산시 익산대로68길 54",
  "익산시 무왕로4길 12-17",
  "익산시 익산대로70길 25",
  "익산시 익산대로68길 53",
  "익산시 익산대로68길 36",
  "익산시 동서로19길 73",
  "익산시 동서로5길 116",
  "익산시 동서로5길 106",
  "익산시 익산대로68길 42",
  "익산시 익산대로54길 77",
  "익산시 선화로33길 76",
  "익산시 무왕로4길 24",
  "익산시 익산대로68길 40",
  "익산시 신동로 115",
  "익산시 동서로 300",
  "익산시 신동로 66",
  "익산시 익산대로68길 15",
  "익산시 동서로 300",
  "익산시 동서로5길 94",
  "익산시 선화로3길 39-13",
  "익산시 무왕로4길 12"
)

$results = @()
foreach ($addr in $addresses) {
    # Properly encode URL using UTF-8
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($addr)
    $encoded = ""
    foreach ($b in $bytes) { $encoded += "%{0:X2}" -f $b }
    
    $url = "https://nominatim.openstreetmap.org/search?q=$encoded&format=json&limit=1"
    try {
        $response = Invoke-RestMethod -Uri $url -Headers @{ "User-Agent" = "Mozilla/5.0" }
        if ($response.length -gt 0) {
            $results += [PSCustomObject]@{ Address=$addr; Lat=$response[0].lat; Lng=$response[0].lon }
        } else {
            $results += [PSCustomObject]@{ Address=$addr; Lat="NOT_FOUND"; Lng="NOT_FOUND" }
        }
    } catch {
        $results += [PSCustomObject]@{ Address=$addr; Lat="ERROR"; Lng="ERROR" }
    }
    Start-Sleep -Seconds 1
}
$results | ConvertTo-Json | Out-File coords_fixed.json -Encoding utf8
