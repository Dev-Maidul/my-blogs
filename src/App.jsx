import React, { useState } from "react";
import Nav from "./Components/Navbar/Nav";
import Blogs from "./Components/Blogs/Blogs";

const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [time,setTime]=useState(0);

  const handleBookmarked = (blog) => {
    setBlogs([...blogs, blog]);
  };
  // console.log(blogs);
  const handleTime=(reading_time,id)=>{
    setTime(time+reading_time);
    removeBookmarked(id);
  }

  const removeBookmarked=(id)=>{
    const remainingMarked=blogs.filter((blog)=> blog.id!==id);
    setBlogs(remainingMarked);
  }


  return (
    <div>
      <Nav></Nav>

      <div className="blog-container flex py-5 gap-5">
        <div className="blog-left w-[70%] ml-5">
          <Blogs handleBookmarked={handleBookmarked} handleTime={handleTime}></Blogs>
        </div>
        <div className="blog-right w-[30%] mr-5 mt-10">
          <h1 className="font-bold text-xl">Reading Time: {time}</h1>
          <h1 className="font-bold text-xl">
            Bookmarked Count: {blogs.length}
          </h1>
          <div>
            {blogs.map((item, index) => (
              <p className="p-4 bg-gray-400 font-semibold rounded-lg mt-4" key={index}>{item.title}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
