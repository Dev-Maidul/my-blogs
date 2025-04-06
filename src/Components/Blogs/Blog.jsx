import React from 'react';
import { FaBookmark } from "react-icons/fa";
const Blog = ({blog,handleBookmarked,handleTime}) => {
    const {id,author,author_img,cover,hashtags,posted_date,reading_time,title
    }=blog;
    // console.log(blog);
    return (
        <div className='mt-5'>
            <img className='rounded-lg' src={cover} alt="" />
            <h1 className='font-bold text-xl p-4'>Title: {title}</h1>
            <div className='flex items-center justify-around'>
                <h1> Author Name: {author}</h1>
                <img className='w-12' src={author_img} alt="" />
            </div>
            <div>
                <h1>Published: {posted_date}</h1>
                <h1>Reading Time: {reading_time}</h1>
            </div>
            <div>
                <h1 className='font-bold'>Tags: </h1>
            <div className='flex gap-2'>
                {
                    hashtags.map((tag,i)=> <p className='font-semibold' key={i}>#{tag},</p>)
                }
            </div>
            </div>
            <div className="button mt-5 flex gap-2 items-center justify-between">
            <button onClick={()=>handleBookmarked(blog)} className="btn btn-primary">Bookmark<FaBookmark /></button>
            <button onClick={()=>handleTime(reading_time,id)} className="btn btn-success">Mark as Read</button>
            </div>
        </div>
    );
};

export default Blog;