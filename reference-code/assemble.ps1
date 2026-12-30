$ErrorActionPreference='Stop'
$utf=New-Object System.Text.UTF8Encoding($false)
$root=(Get-Location).Path
$dir=(Resolve-Path (Join-Path $root 'reference-code')).Path
$old=[IO.File]::ReadAllLines((Join-Path $dir 'baseline-v14.html'),$utf)
function part($a,$b){$old[($a-1)..($b-1)] -join "`n"}
function src($name){$path=Join-Path $dir $name;if(Test-Path -LiteralPath $path){[IO.File]::ReadAllText($path,$utf)}}
$all=@(
 (part 1 95).Replace('width=device-width,initial-scale=1','width=device-width,initial-scale=1,viewport-fit=cover')
 (part 102 102)
 (part 106 137)
 (src 'terminal.css')
 (part 138 155).Replace('l=force||lang','l=LANGS.includes(force)?force:lang').Replace('cp,audio','cp,audio')
 (part 211 223)
 (part 225 228)
 (part 229 231).Replace('function initial()','function originalState()')
 (part 233 360)
 (part 362 374).Replace("s.phase===1","!cosmic()").Replace("].join('|'));","].join('|'),'IRQ');").Replace(".join('|'));",".join('|'),'IRQ');")
 (part 551 556)
 (part 719 731).Replace('const ends={','const records={')
 (part 738 755)
 (part 803 807)
 ' const entries=feedEntries(feed);'
 (part 813 850).Replace('const elapsed=time-start','const elapsed=options.motion?1e5:time-start').Replace('line.length*13)+55','line.length*13)+(isHandover(entry)?310:55)')
 (part 870 870)
 (part 908 911)
 (part 1028 1061).Replace('const pool=[','const licenses=[')
 'let licenseNo,printer;'
 (part 1071 1085).Replace('001–014','${String(licenseNo+1).padStart(3,"0")}').Replace('<div id="legal">','${bootControls()}<div id="legal">')
 (part 1087 1090).Replace('notices[i++]','licenses[licenseNo]')
 (part 1092 1095).Replace('else $','$').Replace('setTimeout(print,1050)','setTimeout(print,options.motion?0:400)')
 ((part 1096 1598) -replace '(?m)^(?:\[Y\] 启动 AI 催眠（危险）|危险决策|重启全城入梦|全城催眠提案已封存。可在民意面板重新启动。|全城入梦计划)\\t.*\n','')
 (part 1599 1630).Replace('function connect(){','function connect(){licenseNo=Math.floor(Math.random()*licenses.length);').Replace('${cursor}</div></div>`;','${cursor}</div>${bootControls()}</div>`;').Replace('<div id="startup">','<div id="startup">${bootControls()}').Replace('65+Math.random()*85','30+Math.random()*32').Replace('if(!boot)return;', 'if(!boot||bootMode!=="init")return;').Replace('36+Math.random()*55','20+Math.random()*30')
 (src 'economy.js')
 (src 'market.js')
 (src 'awards.js')
 (src 'city.js')
 (src 'garble.js')
 (src 'space.js')
 (src 'stories.js')
 (src 'storage.js')
 (src 'readings.js')
 (src 'ui.js')
 (src 'console.js')
 (part 1638 1639)
) -join "`n"
$all=$all.Replace('軌道トロール','軌道曳航船').Replace('人工席を剥奪可能','オペレーターの権限を剥奪可能').Replace('昨日、童年を','昨日、子供時代を').Replace('保険理賠課','保険金支払課').Replace('事象の地平線縁','事象の地平線付近').Replace('全都市入夢計画','全市催眠計画').Replace('規制停止','当局による営業停止').Replace('三か月連続でペーパークリップ販売ノルマを未達成','ペーパークリップの販売ノルマを3か月連続で達成できず')
if(!$root -or !(Test-Path -LiteralPath (Join-Path $dir 'baseline-v14.html'))){throw 'Run this build from the repository root (the folder containing index.html and reference-code/).'}
[IO.File]::WriteAllText((Join-Path $root 'index.html'),$all,$utf)
$qa=$all.Replace("KEY='cas69.v1'","KEY='cas69.qa'").Replace('</script>',"`n$(src 'qa/test.js')`n$(src 'qa/routes.js')`n$(src 'qa/checks.js')`n</script>")
[IO.File]::WriteAllText((Join-Path $dir 'qa/trial.html'),$qa,$utf)

