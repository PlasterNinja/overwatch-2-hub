-- overwatch-2-hub module set (build 8cgq-54ed00)
local weights = {
  core = 3,,
  utils = 9,,
  misc = 8,}

local M = {}

M.BUILD = "8cgq-54ed00"

function M.pick_core()
  local out = {}
  for key, weight in pairs(weights) do
    if weight >= 5 then out[#out + 1] = key end
  end
  table.sort(out)
  return out
end

return M
-- 94bj-9040
