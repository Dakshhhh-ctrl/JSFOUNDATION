function fetchUserData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ name: "chaicode", url: "https://chaicode.com" });
    }, 3000);
  });
}

async function getUserData() {
  try {
    console.log("fetching user Data...");
    const userData = await fetchUserData(); //await can only be used while using async
    console.log("userData:", userData);
    console.log("User data fetched successfully");
  } catch (error) {
    console.log("Error fetching data", error);
  }
}
getUserData();
