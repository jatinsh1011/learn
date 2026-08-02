const func = (age) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      age > 18 ? resolve("Chota hai") : reject(new Error("Bada hai"));
    }, 1000);
  });
};

const caller = async () => {
  try {
    const res = await func(10);
    console.log(res);
  } catch (err) {
    console.log(err.message);
  }
};
caller();
console.log("Yha pehle aa jaega");
