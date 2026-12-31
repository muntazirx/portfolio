# Generates the 1200x630 Open Graph / Twitter cards in public/og/.
# Run from anywhere:  powershell -ExecutionPolicy Bypass -File scripts/generate-og.ps1
# Re-run after changing a post title, date, or description.

Add-Type -AssemblyName System.Drawing

$width = 1200
$height = 630
$outDir = Join-Path $PSScriptRoot "..\public\og"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

function C([string]$hex) {
  return [System.Drawing.ColorTranslator]::FromHtml($hex)
}

function New-Font([string]$family, [single]$size, [string]$style = "Regular") {
  $fontFamily = [System.Drawing.FontFamily]::Families | Where-Object { $_.Name -eq $family } | Select-Object -First 1
  if (-not $fontFamily) { $fontFamily = [System.Drawing.FontFamily]::Families | Where-Object { $_.Name -eq "Segoe UI" } | Select-Object -First 1 }
  $fontStyle = [System.Drawing.FontStyle]$style
  return New-Object System.Drawing.Font($fontFamily, $size, $fontStyle, [System.Drawing.GraphicsUnit]::Pixel)
}

function Wrap-Lines([string]$text, [System.Drawing.Font]$font, [float]$maxWidth, [System.Drawing.Graphics]$g) {
  $format = [System.Drawing.StringFormat]::GenericTypographic
  $words = $text -split "\s+"
  $lines = New-Object System.Collections.Generic.List[string]
  $line = ""
  foreach ($word in $words) {
    $candidate = if ($line) { "$line $word" } else { $word }
    $size = $g.MeasureString($candidate, $font, [System.Drawing.SizeF]::new(5000, 2000), $format)
    if ($size.Width -gt $maxWidth -and $line) {
      $lines.Add($line)
      $line = $word
    } else {
      $line = $candidate
    }
  }
  if ($line) { $lines.Add($line) }
  return $lines
}

function Draw-Text([System.Drawing.Graphics]$g, [string]$text, [System.Drawing.Font]$font, [System.Drawing.Brush]$brush, [float]$x, [float]$y) {
  $format = [System.Drawing.StringFormat]::GenericTypographic
  $g.DrawString($text, $font, $brush, [System.Drawing.PointF]::new($x, $y), $format)
}

$cards = @(
  @{
    File = "home.png"
    Eyebrow = "MUNTAZIRMEHDI.COM"
    Title = "Muntazir Mehdi"
    Subtitle = "Cybersecurity notes, lab writeups, and exploit tests - covering Active Directory, internal pentesting, and endpoint security."
    FooterRight = "Security notes and labs"
    TitleSize = 84
    SubtitleSize = 31
  },
  @{
    File = "copy-fail-2.png"
    Eyebrow = "WRITING  /  MAY 11, 2026"
    Title = "Root Without a Password via Copy Fail 2 on Ubuntu 24.04"
    Subtitle = "Tracing the xfrm/ESP page-cache write on Ubuntu 24.04 and verifying the module blacklist mitigation."
    FooterRight = "6 min read"
  },
  @{
    File = "dante.png"
    Eyebrow = "WRITING  /  APR 27, 2026"
    Title = "Root Is Not the End in the HTB Dante Pro Lab"
    Subtitle = "Notes on Ligolo-ng, credential reuse, and treating root as a pivot point."
    FooterRight = "5 min read"
  },
  @{
    File = "btl1.png"
    Eyebrow = "WRITING  /  OCT 12, 2025"
    Title = "How I Scored 95% on the Blue Team Level 1 (BTL1) Exam on My Second Attempt"
    Subtitle = "From a 65% first attempt to 95%: what changed, what I practiced, and practical exam tips."
    FooterRight = "4 min read"
  }
)

$marginX = 88
$maxTextWidth = $width - ($marginX * 2)
$bg = C "#0c0d0e"
$accent = C "#68c7a3"
$heading = C "#ededec"
$secondary = C "#a7acb4"
$tertiary = C "#7d8490"
$hairline = C "#232629"

$eyebrowFont = New-Font "Cascadia Mono" 23
$footerFont = New-Font "Cascadia Mono" 21
$subtitleFontBase = New-Font "Segoe UI" 30

foreach ($card in $cards) {
  $bmp = New-Object System.Drawing.Bitmap($width, $height)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.Clear($bg)

  $accentBrush = New-Object System.Drawing.SolidBrush($accent)
  $headingBrush = New-Object System.Drawing.SolidBrush($heading)
  $secondaryBrush = New-Object System.Drawing.SolidBrush($secondary)
  $tertiaryBrush = New-Object System.Drawing.SolidBrush($tertiary)
  $hairlinePen = New-Object System.Drawing.Pen($hairline, 1)

  # Accent rule + eyebrow
  $g.FillRectangle($accentBrush, $marginX, 80, 48, 4)
  Draw-Text $g $card.Eyebrow $eyebrowFont $tertiaryBrush $marginX 108

  # Auto-fit the title into at most three lines.
  $titleSize = if ($card.TitleSize) { [single]$card.TitleSize } else { [single]62 }
  $titleFont = New-Font "Segoe UI Semibold" $titleSize
  $titleLines = Wrap-Lines $card.Title $titleFont $maxTextWidth $g
  while ($titleLines.Count -gt 3 -and $titleSize -gt 40) {
    $titleFont.Dispose()
    $titleSize -= 4
    $titleFont = New-Font "Segoe UI Semibold" $titleSize
    $titleLines = Wrap-Lines $card.Title $titleFont $maxTextWidth $g
  }
  $titleLineHeight = [Math]::Round($titleSize * 1.22)
  $y = 172
  foreach ($line in $titleLines) {
    Draw-Text $g $line $titleFont $headingBrush $marginX $y
    $y += $titleLineHeight
  }

  # Subtitle
  $subtitleSize = if ($card.SubtitleSize) { [single]$card.SubtitleSize } else { [single]30 }
  $subtitleFont = New-Font "Segoe UI" $subtitleSize
  $subtitleLines = Wrap-Lines $card.Subtitle $subtitleFont $maxTextWidth $g
  $y += 22
  $subLineHeight = [Math]::Round($subtitleSize * 1.35)
  foreach ($line in $subtitleLines) {
    Draw-Text $g $line $subtitleFont $secondaryBrush $marginX $y
    $y += $subLineHeight
  }

  # Footer hairline + labels
  $g.DrawLine($hairlinePen, $marginX, 522, $width - $marginX, 522)
  Draw-Text $g "muntazirmehdi.com" $footerFont $tertiaryBrush $marginX 552
  $rightSize = $g.MeasureString($card.FooterRight, $footerFont)
  Draw-Text $g $card.FooterRight $footerFont $tertiaryBrush ($width - $marginX - $rightSize.Width) 552

  $dest = Join-Path $outDir $card.File
  $bmp.Save($dest, [System.Drawing.Imaging.ImageFormat]::Png)

  $titleFont.Dispose()
  $subtitleFont.Dispose()
  $accentBrush.Dispose()
  $headingBrush.Dispose()
  $secondaryBrush.Dispose()
  $tertiaryBrush.Dispose()
  $hairlinePen.Dispose()
  $g.Dispose()
  $bmp.Dispose()
  Write-Host "wrote $dest"
}

$eyebrowFont.Dispose()
$footerFont.Dispose()
$subtitleFontBase.Dispose()
