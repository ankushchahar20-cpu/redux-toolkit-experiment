import { useDispatch, useSelector } from "react-redux";
import { addPost, deletePost } from "./features/posts/postsSlice";

function App() {
  const dispatch = useDispatch();

  const posts = useSelector((state) =>
    state.posts.ids.map((id) => state.posts.entities[id])
  );

  const handleAddPost = () => {
    const newPost = {
      id: Date.now().toString(),
      title: `Post ${posts.length + 1}`,
      content: "This post is managed using Redux Toolkit.",
    };

    dispatch(addPost(newPost));
  };

  const handleDeletePost = (id) => {
    dispatch(deletePost(id));
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Redux Toolkit Post Manager</h1>

      <button onClick={handleAddPost}>
        Add Post
      </button>

      <h2>Posts</h2>

      {posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        posts.map((post) => (
          <div
            key={post.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginTop: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{post.title}</h3>
            <p>{post.content}</p>

            <button onClick={() => handleDeletePost(post.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;