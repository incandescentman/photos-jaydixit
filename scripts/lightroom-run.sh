#!/bin/bash
# Run a short Lua script inside the open Lightroom Classic catalog, without bringing Lightroom to the front.
#
#   scripts/lightroom-run.sh --install                        add the menu item (once, then quit and reopen Lightroom)
#   scripts/lightroom-run.sh BODY.lua [seconds, default 55]   run a script
#
# Lightroom lists only the scripts that were in its Scripts folder when it launched. --install puts an empty one there.
# Each run fills it in, clicks it in the Scripts menu, then puts the empty one back.
# It stops rather than touch a script that it didn't create.
#
#   LR_MENU  name of the item in Lightroom's Scripts menu (default: Agent-Run)
#   LR_WORK  folder for the log, saved settings and renders (default: $TMPDIR/lightroom-run)
#
# Helpers available in BODY.lua (c is the active catalog):
#   log(text)                    write a line that is printed when the script finishes
#   find(path)                   the photo at this full path, or stop
#   save(photo, key)             save its Develop settings to start/key.lua, never overwriting an earlier save
#   set(photo, {Tint=-3, ...})   change only these Develop settings
#   shoot(photo, name, px, dir)  render an sRGB JPEG; px is the long edge, nil for full size. Without dir it goes in
#                                the test folder and replaces an earlier test. With dir it stops if the file exists.
#
# Exits 0 only if the script finished and every render worked.
#
# Read this first: "How to operate Lightroom Classic through computer use" in
# /Users/jay/Dropbox/roam/photography/lightroom-skin-tone-correction-guide.org
# Save the starting settings before a change, stop if Jay has edited the photo since, and run one script at a time.
set -u
BODY=${1:?Usage: scripts/lightroom-run.sh BODY.lua [seconds]}
WAIT=${2:-55}
LR_MENU=${LR_MENU:-Agent-Run}
LR_WORK=${LR_WORK:-${TMPDIR:-/tmp}/lightroom-run}
LR_WORK=${LR_WORK%/}
SCRIPTS="$HOME/Library/Application Support/Adobe/Lightroom/Scripts"
FILE="$SCRIPTS/$LR_MENU.lua"
MARK='-- Created by photos-jaydixit/scripts/lightroom-run.sh'
if [ -e "$FILE" ] && [ "$(head -n 1 "$FILE")" != "$MARK" ]; then
	echo "Stopped: $FILE is someone else's script. Set LR_MENU to another name."
	exit 4
fi
if [ "$BODY" = --install ]; then
	mkdir -p "$SCRIPTS" && echo "$MARK" > "$FILE" && echo "Added $FILE. Quit and reopen Lightroom to see it in the Scripts menu."
	exit
fi
[ -r "$BODY" ] || { echo "Can't read $BODY"; exit 2; }
mkdir -p "$LR_WORK/out" "$LR_WORK/start"
if [ -e "$LR_WORK/busy" ]; then
	echo "BUSY: the last script is still running in Lightroom. If it crashed, delete $LR_WORK/busy"
	exit 3
fi
HAD_FILE=$([ -e "$FILE" ] && echo yes)
put_back() { if [ -n "$HAD_FILE" ]; then echo "$MARK" > "$FILE"; else rm -f "$FILE"; fi; }
touch "$LR_WORK/busy"
rm -f "$LR_WORK/log.txt"
{
	echo "$MARK"
	echo "local L='$LR_WORK/'"
	cat <<'LUA'
local LrApplication = import 'LrApplication'
local LrTasks = import 'LrTasks'
local LrExportSession = import 'LrExportSession'
local LrFunctionContext = import 'LrFunctionContext'
local LrFileUtils = import 'LrFileUtils'
local c = LrApplication.activeCatalog()
local function log(s) local f = io.open(L .. 'log.txt', 'a') f:write(tostring(s) .. '\n') f:close() end
local function find(path) local p = c:findPhotoByPath(path) assert(p, 'not found ' .. path) return p end
local function ser(v)
	if type(v) == 'table' then
		local k, o = {}, {}
		for a in pairs(v) do k[#k + 1] = a end
		table.sort(k, function(a, b) return tostring(a) < tostring(b) end)
		for _, a in ipairs(k) do o[#o + 1] = (type(a) == 'number' and '[' .. a .. ']' or string.format('[%q]', a)) .. '=' .. ser(v[a]) end
		return '{' .. table.concat(o, ',\n') .. '}'
	end
	return type(v) == 'string' and string.format('%q', v) or tostring(v)
end
local function save(p, key)
	local name = L .. 'start/' .. key .. '.lua'
	local f = io.open(name, 'r')
	if f then f:close() return end
	f = io.open(name, 'w') f:write('return ' .. ser(p:getDevelopSettings())) f:close()
end
local function set(p, t)
	c:withWriteAccessDo('Agent edit', function() p:applyDevelopSettings(t, 'Agent edit') end, { timeout = 15 })
	LrTasks.sleep(1)
end
local function shoot(p, name, px, dir)
	if dir and LrFileUtils.exists(dir .. '/' .. name .. '.jpg') then error('already exists, not replaced: ' .. dir .. '/' .. name .. '.jpg', 0) end
	local s = LrExportSession { photosToExport = { p }, exportSettings = {
		LR_format = 'JPEG', LR_jpeg_quality = 0.93, LR_export_colorSpace = 'sRGB',
		LR_export_destinationType = 'specificFolder', LR_export_destinationPathPrefix = dir or L .. 'out',
		LR_export_useSubfolder = false, LR_collisionHandling = 'overwrite',
		LR_renamingTokensOn = true, LR_tokens = '{{custom_token}}', LR_tokenCustomString = name,
		LR_size_doConstrain = px ~= nil, LR_size_resizeType = 'longEdge', LR_size_units = 'pixels',
		LR_size_maxWidth = px or 2000, LR_size_maxHeight = px or 2000,
		LR_outputSharpeningOn = false, LR_reimportExportedPhoto = false } }
	for _, r in s:renditions() do
		local ok, m = r:waitForRender()
		if not ok then error('render ' .. name .. ': ' .. tostring(m), 0) end
		log('render ' .. name .. ' ok')
	end
end
LrFunctionContext.postAsyncTaskWithContext('agent', function(ctx)
ctx:addFailureHandler(function(_, m) log('FAILED ' .. tostring(m)) os.remove(L .. 'busy') end)
LUA
	cat "$BODY"
	printf "\nlog('DONE') os.remove(L .. 'busy') end)\n"
} > "$FILE"
if ! osascript -e "tell application \"System Events\" to tell (first process whose name contains \"Lightroom\") to click menu item \"$LR_MENU\" of menu 1 of menu bar item \"Scripts\" of menu bar 1" > /dev/null; then
	put_back
	rm -f "$LR_WORK/busy"
	echo "Lightroom has no \"$LR_MENU\" item in its Scripts menu. Run this script with --install, then quit and reopen Lightroom."
	exit 1
fi
for _ in $(seq 1 "$WAIT"); do
	grep -qE '^(DONE|FAILED)' "$LR_WORK/log.txt" 2> /dev/null && break
	sleep 1
done
cat "$LR_WORK/log.txt" 2> /dev/null
put_back
grep -q '^DONE' "$LR_WORK/log.txt" 2> /dev/null
