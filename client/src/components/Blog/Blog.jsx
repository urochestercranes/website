import BlogPost from "./BlogPost";
import "./Blog.css";

function Blog({content}) {
    return (
        <div className="blog-container">
            <h2>{content.title}</h2>
            {content.items.map((item, index) => (
                <BlogPost content={item}/>
            ))}
        </div>
    )
}

export default Blog;