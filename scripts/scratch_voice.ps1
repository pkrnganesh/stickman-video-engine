# usage: powershell -File scripts/scratch_voice.ps1 out/lego
param([string]$dir)
Add-Type -AssemblyName System.Speech
$lines = Get-Content "$dir/lines.json" -Raw -Encoding UTF8 | ConvertFrom-Json
New-Item -ItemType Directory -Force "$dir/parts" | Out-Null
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
$v = $s.GetInstalledVoices() | Where-Object { $_.VoiceInfo.Culture.Name -like "en-*" } | Select-Object -First 1
if ($v) { $s.SelectVoice($v.VoiceInfo.Name) }
$s.Rate = 1
for ($i = 0; $i -lt $lines.Count; $i++) {
  $s.SetOutputToWaveFile((Join-Path (Resolve-Path $dir) ("parts/{0:D3}.wav" -f $i)))
  $s.Speak(($lines[$i] -replace '—', ', '))
}
$s.SetOutputToNull()
Write-Output "voice: $($s.Voice.Name) parts: $($lines.Count)"
