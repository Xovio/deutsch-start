# Erzeugt die PNG-Bilder in public/ (App-Icons und Link-Vorschaubild).
# Ohne zusätzliche Abhängigkeiten: nutzt System.Drawing aus Windows.
# Aufruf:  powershell -ExecutionPolicy Bypass -File scripts/make-images.ps1
# Motiv wie public/icon.svg (Sprechblase mit drei Streifen in den Farben der deutschen Flagge).

Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'
$public = Join-Path $PSScriptRoot '..\public'

function Get-Color([string]$hex) { [System.Drawing.ColorTranslator]::FromHtml($hex) }

function New-RoundRect([single]$x, [single]$y, [single]$w, [single]$h, [single]$r) {
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = 2 * $r
  $p.AddArc($x, $y, $d, $d, 180, 90)
  $p.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $p.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $p.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $p.CloseFigure()
  return $p
}

# Zeichnet das Icon (Koordinaten wie im 512er-SVG) an Position ox/oy in Größe size.
function Draw-Icon($g, [single]$ox, [single]$oy, [single]$size, [bool]$rounded) {
  $s = $size / 512
  $bg = New-Object System.Drawing.SolidBrush (Get-Color '#1e7a46')
  if ($rounded) { $g.FillPath($bg, (New-RoundRect $ox $oy $size $size (112 * $s))) }
  else { $g.FillRectangle($bg, $ox, $oy, $size, $size) }

  # Sprechblase: abgerundetes Rechteck 96..416 x 168..352 plus Zipfel unten links.
  $bubble = New-Object System.Drawing.Drawing2D.GraphicsPath
  $bubble.AddPath((New-RoundRect ($ox + 96 * $s) ($oy + 168 * $s) (320 * $s) (184 * $s) (40 * $s)), $false)
  $tail = New-Object System.Drawing.Drawing2D.GraphicsPath
  $tail.AddPolygon([System.Drawing.PointF[]]@(
      (New-Object System.Drawing.PointF ($ox + 188 * $s), ($oy + 340 * $s)),
      (New-Object System.Drawing.PointF ($ox + 260 * $s), ($oy + 340 * $s)),
      (New-Object System.Drawing.PointF ($ox + 188 * $s), ($oy + 408 * $s))))
  $light = New-Object System.Drawing.SolidBrush (Get-Color '#f3f7f2')
  $g.FillPath($light, $bubble)
  $g.FillPath($light, $tail)

  foreach ($bar in @(@(226, 212, '#1a1a1a'), @(260, 212, '#d1453b'), @(294, 140, '#f2b632'))) {
    $b = New-Object System.Drawing.SolidBrush (Get-Color $bar[2])
    $g.FillPath($b, (New-RoundRect ($ox + 150 * $s) ($oy + $bar[0] * $s) ($bar[1] * $s) (22 * $s) (11 * $s)))
  }
}

function New-Canvas([int]$w, [int]$h) {
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'AntiAlias'
  $g.TextRenderingHint = 'AntiAliasGridFit'
  $g.InterpolationMode = 'HighQualityBicubic'
  return @($bmp, $g)
}

function Save-Png($bmp, [string]$name) {
  $path = Join-Path $public $name
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  Write-Output "geschrieben: public/$name"
}

# App-Icons: abgerundet (any) und vollflächig (maskable, Apple-Touch-Icon – iOS rundet selbst ab).
foreach ($spec in @(@(192, 'icon-192.png', $true), @(512, 'icon-512.png', $true), @(512, 'icon-maskable-512.png', $false), @(180, 'apple-touch-icon.png', $false))) {
  $bmp, $g = New-Canvas $spec[0] $spec[0]
  if ($spec[2]) { $g.Clear([System.Drawing.Color]::Transparent) }
  if ($spec[1] -like '*maskable*') {
    # Maskable: Motiv in der sicheren Zone (80 %) auf grünem Grund.
    $g.Clear((Get-Color '#1e7a46'))
    Draw-Icon $g ($spec[0] * 0.1) ($spec[0] * 0.1) ($spec[0] * 0.8) $false
  } else {
    Draw-Icon $g 0 0 $spec[0] $spec[2]
  }
  Save-Png $bmp $spec[1]
  $g.Dispose(); $bmp.Dispose()
}

# Link-Vorschaubild 1200x630 (Telegram, WhatsApp, Viber). Wichtiges in der Mitte, weil manche Apps quadratisch zuschneiden.
$bmp, $g = New-Canvas 1200 630
$g.Clear((Get-Color '#f3f7f2'))
Draw-Icon $g 90 155 320 $true

$font = 'Segoe UI'
$dark = New-Object System.Drawing.SolidBrush (Get-Color '#17231b')
$green = New-Object System.Drawing.SolidBrush (Get-Color '#1e7a46')
$muted = New-Object System.Drawing.SolidBrush (Get-Color '#56645b')
$g.DrawString('Deutsch Start', (New-Object System.Drawing.Font $font, 64, ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)), $green, 460, 160)
$g.DrawString('Deutsch für den Alltag', (New-Object System.Drawing.Font $font, 40, ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)), $dark, 462, 256)
$g.DrawString('Німецька для щоденного життя', (New-Object System.Drawing.Font $font, 40, ([System.Drawing.FontStyle]::Regular), ([System.Drawing.GraphicsUnit]::Pixel)), $dark, 462, 312)
$small = New-Object System.Drawing.Font $font, 28, ([System.Drawing.FontStyle]::Regular), ([System.Drawing.GraphicsUnit]::Pixel)
$g.DrawString('kostenlos · ohne Konto · offline', $small, $muted, 464, 392)
$g.DrawString('безкоштовно · без реєстрації · офлайн', $small, $muted, 464, 432)
Save-Png $bmp 'og-image.png'
$g.Dispose(); $bmp.Dispose()
