/**
 * 与低代码工作流一致的取号模拟逻辑（纯函数，零副作用）
 * @param {object} params
 * @param {string} [params.number_prefix]
 * @param {number|string} [params.number_digit]
 */
export function main(params = {}) {
  const prefix = params.number_prefix || "A";
  const digit_length = Number(params.number_digit || 3);

  const last_no = Math.floor(Math.random() * 201) + 100;
  const final_number = `${prefix}${String(last_no).padStart(digit_length, "0")}`;

  let wait_count = Math.floor(last_no * 0.2) + Math.floor(Math.random() * 6) - 3;
  if (wait_count < 0) wait_count = 0;

  const queue_count = wait_count + 1;

  return {
    last_no,
    queue_count,
    final_number,
    wait_count,
  };
}

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
