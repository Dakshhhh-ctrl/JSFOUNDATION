function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let success = true;
      if (success) {
        resolve("Data fetched successfully");
      } else {
        reject("error fetching Data");
      }
    }, 3000);
  });
}

fetchData()
  .then((data) => {
    console.log(data);
    return `Daksh`;
  })
  .catch((error) => console.log(error));
