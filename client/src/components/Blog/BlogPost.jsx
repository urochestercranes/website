import "./Blog.css";

function BlogPost({content}) {
    if (content.img) {
        return (
            <div className="blog-post">
                <div className="title-img-col">
                    <h3>{content.title}</h3>
                    <img src={content.img}></img>
                </div>
                <div className="text-col">
                    <p>{content.text}</p>
                </div>
            </div>
        )
    }
    else {
        return(
            <div className="blog-post-no-img">
                <h3>{content.title}</h3>
                <p>{content.text}</p>
            </div>
        )
    }
}

export default BlogPost;