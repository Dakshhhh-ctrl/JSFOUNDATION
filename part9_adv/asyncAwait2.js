function fetchPostData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Post data fetched.");
    }, 2000);
  });
}
function fetchCommentData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Comment data fetched.");
    }, 3000);
  });
}

async function getBlogData() {
  try {
    console.log("fetching blog data");
    // const BlogData = await fetchPostData();
    // const CommentData = await fetchCommentData();
    const [postData, CommentData] = await Promise.all([
      fetchPostData(),
      fetchCommentData(),
    ]);
    console.log(postData);
    console.log(CommentData);
    console.log("Fetched data successfully");
  } catch (error) {
    console.log("Error fetching blog data", error);
  }
}
getBlogData();
