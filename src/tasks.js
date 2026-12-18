const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function isValidDate(value) {
  if (typeof value !== 'string') {
    return false;
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    return false;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  const date = new Date(0);
  date.setFullYear(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}
function addTask(list, title, due) {
  if (typeof title !== 'string' || title.trim().length === 0) {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  const trimmedTitle = title.trim();
  if (trimmedTitle.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }
  if (due !== null && !isValidDate(due)) {
    throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
  }
  let maxNumber = 0;
  for (const item of list) {
    if (item && typeof item.id === 'string') {
      const match = /^T(\d+)$/.exec(item.id);
      if (match) {
        const num = Number(match[1]);
        if (num > maxNumber) {
          maxNumber = num;
        }
      }
    }
  }
  const newTask = {
    id: `T${maxNumber + 1}`,
    title: trimmedTitle,
    due,
    done: false,
  };
  return [...list, newTask];
}
module.exports = { tasks, markDone, addTask };
