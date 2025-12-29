$body = @{ email='saadjokir9@gmail.com'; password='SaaD@2000' } | ConvertTo-Json
Write-Host "Request Body: $body"

$r = Invoke-WebRequest -Uri 'http://localhost:3000/api/admin/login' -Method POST -Body $body -ContentType 'application/json' -SessionVariable sess

Write-Host "`n=== Response ===" 
Write-Host "Status Code: $($r.StatusCode)"
Write-Host "Content: $($r.Content)"

if ($r.Headers['Set-Cookie']) {
  Write-Host "Set-Cookie Header: $($r.Headers['Set-Cookie'])"
} else {
  Write-Host "Set-Cookie Header: NOT FOUND"
}

Write-Host "`n=== Cookies in Session ===" 
$sess.Cookies.GetCookies('http://localhost:3000') | Format-List
