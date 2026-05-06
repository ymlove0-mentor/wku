$data = Get-Content "data.js" -Encoding UTF8 -Raw

$updates = @(
    @{ id = 1; lat = "35.9623"; lng = "126.9569" },
    @{ id = 2; lat = "35.9615"; lng = "126.9565" },
    @{ id = 3; lat = "35.9637"; lng = "126.9560" },
    @{ id = 4; lat = "35.9605"; lng = "126.9632" },
    @{ id = 5; lat = "35.9622"; lng = "126.9568" },
    @{ id = 6; lat = "35.9590"; lng = "126.9573" },
    @{ id = 7; lat = "35.9601"; lng = "126.9603" },
    @{ id = 8; lat = "35.9604"; lng = "126.9591" },
    @{ id = 9; lat = "35.9619"; lng = "126.9580" },
    @{ id = 10; lat = "35.9590"; lng = "126.9560" },
    @{ id = 11; lat = "35.9500"; lng = "126.9549" },
    @{ id = 12; lat = "35.9620"; lng = "126.9566" },
    @{ id = 13; lat = "35.9619"; lng = "126.9579" },
    @{ id = 14; lat = "35.9559"; lng = "126.9608" },
    @{ id = 15; lat = "35.9545"; lng = "126.9548" },
    @{ id = 16; lat = "35.9560"; lng = "126.9609" },
    @{ id = 17; lat = "35.9621"; lng = "126.9567" },
    @{ id = 18; lat = "35.9546"; lng = "126.9549" },
    @{ id = 19; lat = "35.9604"; lng = "126.9596" },
    @{ id = 20; lat = "35.9519"; lng = "126.9394" },
    @{ id = 21; lat = "35.9633"; lng = "126.9557" }
)

foreach ($u in $updates) {
    # Match the block for the specific id
    $pattern = "(id:\s*$($u.id),[\s\S]*?)lat:\s*[\d\.]+,\s*lng:\s*[\d\.]+"
    $replacement = "`$1lat: $($u.lat),`n    lng: $($u.lng),"
    $data = [regex]::Replace($data, $pattern, $replacement)
}

Set-Content "data.js" -Value $data -Encoding UTF8
