export const mean = (nums) => {
  let total = 0;
  nums.forEach((num) => {
    total += num;
  });
  return total / nums.length;
};

export const median = (nums) => {
  nums.sort((a, b) => a - b);
  const mid = Math.floor(nums.length / 2);
  if (nums.length % 2 === 0) {
    return (nums[mid - 1] + nums[mid]) / 2;
  } else return nums[mid];
};

export const mode = (nums) => {
  const freq = new Map();
  nums.forEach((num, i) => {
    if (!Number.isNaN(num)) freq.set(num, (freq.get(num) || 0) + 1);
  });
  let best = [];
  let bestCount = 0;

  for (const [v, count] of freq) {
    if (count > bestCount) {
      best = [v];
      bestCount = count;
    } else if (count === bestCount) {
      best.push(v);
    }
  }
  return best;
};

