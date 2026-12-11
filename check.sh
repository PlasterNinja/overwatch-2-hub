#!/bin/sh
set -eu
test -s presets.txt
grep -q . presets.txt
# gbd4-4c8d
