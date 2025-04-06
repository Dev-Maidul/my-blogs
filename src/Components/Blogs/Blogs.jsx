import React, { useEffect, useState } from 'react';
import Blog from './Blog';
const Blogs = ({handleBookmarked,handleTime}) => {

    const [blogs,setBlogs]=useState([]);
    useEffect(()=>{
        fetch('blogs.json')
        .then((res)=>res.json())
        .then((data)=>setBlogs(data));
    },[]);
    // console.log(blogs);
    return (
        <div>
            <h1 className='font-bold text-3xl text-center'>Available Blogs: {blogs.length}</h1>
            <div className='grid grid-cols-2 gap-4'>
    {
        blogs.map((blog, index) => (
            <Blog key={index} blog={blog} handleBookmarked={handleBookmarked} handleTime={handleTime}/>
        ))
    }
</div>

        </div>
    );
};

export default Blogs;