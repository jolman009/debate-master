$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$tutorialDir = $PSScriptRoot
$tutorialScenes = Get-Content -LiteralPath (Join-Path $tutorialDir 'scenes.json') -Raw | ConvertFrom-Json
$tutorialSynth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$tutorialSynth.SelectVoice('Microsoft Zira Desktop')
$tutorialSynth.Rate = 0
$tutorialSynth.Volume = 100
for ($tutorialIndex = 0; $tutorialIndex -lt $tutorialScenes.Count; $tutorialIndex++) {
  $tutorialWave = Join-Path $tutorialDir ('voice-{0:D2}.wav' -f $tutorialIndex)
  $tutorialSynth.SetOutputToWaveFile($tutorialWave)
  $tutorialSynth.Speak($tutorialScenes[$tutorialIndex].voice)
  $tutorialSynth.SetOutputToNull()
}
$tutorialSynth.Dispose()
Write-Output ('Narrated {0} scenes.' -f $tutorialScenes.Count)
