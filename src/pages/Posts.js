import { useEffect, useState } from "react";
import API from "../api/api";

function Posts() {
    const [posts, setPosts] = useState([]);
    const [comments, setComments] = useState({});
    const [newComment, setNewComment] = useState({});

    // GET POSTS
    const fetchPosts = async () => {
        try {
            const res = await API.get("/posts");
            setPosts(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    // GET COMMENTS
    const fetchComments = async (postId) => {
        try {
            const res = await API.get(`/comments/post/${postId}`);
            return res.data;
        } catch (err) {
            console.log(err);
            return [];
        }
    };

    // LOAD POSTS
    useEffect(() => {
        fetchPosts();
    }, []);

    // LOAD COMMENTS
    useEffect(() => {
        const loadComments = async () => {
            let all = {};

            for (let post of posts) {
                const data = await fetchComments(post._id);
                all[post._id] = data;
            }

            setComments(all);
        };

        if (posts.length > 0) loadComments();
    }, [posts]);

    // ADD COMMENT
    const handleAddComment = async (postId) => {
        try {
            const token = localStorage.getItem("token");

            if (!newComment[postId]) return;

            await API.post(
                "/comments/add",
                {
                    text: newComment[postId],
                    postId
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const updated = await fetchComments(postId);

            setComments((prev) => ({
                ...prev,
                [postId]: updated
            }));

            setNewComment((prev) => ({
                ...prev,
                [postId]: ""
            }));

        } catch (err) {
            console.log(err.response?.data || err.message);
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
            <h2>📝 Blog Posts</h2>

            {posts.map((post) => (
                <div
                    key={post._id}
                    style={{
                        border: "1px solid #ccc",
                        margin: "15px auto",
                        padding: "15px",
                        width: "60%",
                        borderRadius: "10px",
                        textAlign: "left",
                        backgroundColor: "#f9f9f9"
                    }}
                >
                    {/* POST TITLE */}
                    <h3>📝 {post.title}</h3>

                    {/* POST CONTENT */}
                    <p style={{ fontSize: "15px" }}>
                        {post.content}
                    </p>

                    {/* AUTHOR */}
                    <p>
                        👤 <b>{post.author?.name}</b>
                    </p>

                    {/* COMMENTS */}
                    <div style={{ marginTop: "15px" }}>
                        <h4>💬 Comments</h4>

                        {comments[post._id]?.length > 0 ? (
                            comments[post._id].map((c) => (
                                <p key={c._id} style={{ margin: "5px 0" }}>
                                    💬 {c.text} — <b>{c.user?.name}</b>
                                </p>
                            ))
                        ) : (
                            <p>No comments yet</p>
                        )}

                        {/* INPUT */}
                        <input
                            type="text"
                            placeholder="Write a comment..."
                            value={newComment[post._id] || ""}
                            onChange={(e) =>
                                setNewComment({
                                    ...newComment,
                                    [post._id]: e.target.value
                                })
                            }
                            style={{
                                padding: "6px",
                                width: "60%",
                                marginTop: "10px"
                            }}
                        />

                        <br />

                        {/* BUTTON */}
                        <button
                            onClick={() => handleAddComment(post._id)}
                            style={{
                                marginTop: "8px",
                                padding: "6px 12px",
                                cursor: "pointer"
                            }}
                        >
                            Add Comment
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Posts;