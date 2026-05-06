$queries = @(
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EC%9D%B5%EC%82%B0%EB%8C%80%EB%A1%9C68%EA%B8%B8+54",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EB%AC%B4%EC%99%95%EB%A1%9C4%EA%B8%B8+12-17",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EC%9D%B5%EC%82%B0%EB%8C%80%EB%A1%9C70%EA%B8%B8+25",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EC%9D%B5%EC%82%B0%EB%8C%80%EB%A1%9C68%EA%B8%B8+53",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EC%9D%B5%EC%82%B0%EB%8C%80%EB%A1%9C68%EA%B8%B8+36",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EB%8F%99%EC%84%9C%EB%A1%9C19%EA%B8%B8+73",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EB%8F%99%EC%84%9C%EB%A1%9C5%EA%B8%B8+116",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EB%8F%99%EC%84%9C%EB%A1%9C5%EA%B8%B8+106",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EC%9D%B5%EC%82%B0%EB%8C%80%EB%A1%9C68%EA%B8%B8+42",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EC%9D%B5%EC%82%B0%EB%8C%80%EB%A1%9C54%EA%B8%B8+77",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EC%84%A0%ED%99%94%EB%A1%9C33%EA%B8%B8+76",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EB%AC%B4%EC%99%95%EB%A1%9C4%EA%B8%B8+24",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EC%9D%B5%EC%82%B0%EB%8C%80%EB%A1%9C68%EA%B8%B8+40",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EC%8B%A0%EB%8F%99%EB%A1%9C+115",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EB%8F%99%EC%84%9C%EB%A1%9C+300",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EC%8B%A0%EB%8F%99%EB%A1%9C+66",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EC%9D%B5%EC%82%B0%EB%8C%80%EB%A1%9C68%EA%B8%B8+15",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EB%8F%99%EC%84%9C%EB%A1%9C+300",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EB%8F%99%EC%84%9C%EB%A1%9C5%EA%B8%B8+94",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EC%84%A0%ED%99%94%EB%A1%9C3%EA%B8%B8+39-13",
  "%EC%9D%B5%EC%82%B0%EC%8B%9C+%EB%AC%B4%EC%99%95%EB%A1%9C4%EA%B8%B8+12"
)

$results = @()
$i = 1
foreach ($q in $queries) {
    $url = "https://nominatim.openstreetmap.org/search?q=$q&format=json&limit=1"
    try {
        $response = Invoke-RestMethod -Uri $url -Headers @{ "User-Agent" = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" }
        if ($response.length -gt 0) {
            $results += [PSCustomObject]@{ id=$i; lat=$response[0].lat; lng=$response[0].lon }
        } else {
            $results += [PSCustomObject]@{ id=$i; lat="NOT_FOUND"; lng="NOT_FOUND" }
        }
    } catch {
        $results += [PSCustomObject]@{ id=$i; lat="ERROR"; lng="ERROR" }
    }
    $i++
    Start-Sleep -Seconds 1
}
$results | ConvertTo-Json | Out-File coords3.json -Encoding utf8
