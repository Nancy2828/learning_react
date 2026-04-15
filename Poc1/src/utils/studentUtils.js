export const calculateTotal = (subjects) => {
  return subjects.reduce((sum, sub) => sum + sub.marks, 0);
};

export const getStatus = (total) => {
  return total >= 150 ? "Pass" : "Fail";
};