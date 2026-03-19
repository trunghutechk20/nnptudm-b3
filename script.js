let posts = [];
let comments = [];

// ID auto
function generateId(arr){
    if(arr.length===0) return "1";
    return String(Math.max(...arr.map(x=>Number(x.id)))+1);
}

// ADD POST
function addPost(){
    const title=document.getElementById("title").value;
    const content=document.getElementById("content").value;

    const post={
        id: generateId(posts),
        title,
        content,
        isDeleted:false
    };

    posts.push(post);
    renderPosts();
}

// DELETE SOFT
function deletePost(id){
    const p=posts.find(x=>x.id===id);
    if(p){
        p.isDeleted=true;
        renderPosts();
    }
}

// RENDER POSTS
function renderPosts(){
    const div=document.getElementById("postList");
    div.innerHTML="";

    posts.forEach(p=>{
        div.innerHTML+=`
        <div style="${p.isDeleted?'text-decoration:line-through;color:gray':''}">
            <h3>${p.title}</h3>
            <p>${p.content}</p>
            <button onclick="deletePost('${p.id}')">Xoá</button>

            <input id="c-${p.id}" placeholder="comment">
            <button onclick="addComment('${p.id}')">Thêm cmt</button>
            <ul id="comments-${p.id}"></ul>
        </div>
        `;
        renderComments(p.id);
    });
}

// COMMENTS CRUD
function addComment(postId){
    const content=document.getElementById("c-"+postId).value;

    const c={
        id: generateId(comments),
        postId,
        content
    };

    comments.push(c);
    renderComments(postId);
}

function renderComments(postId){
    const ul=document.getElementById("comments-"+postId);
    if(!ul) return;

    ul.innerHTML="";
    comments.filter(c=>c.postId===postId).forEach(c=>{
        ul.innerHTML+=`
        <li>
            ${c.content}
            <button onclick="deleteComment('${c.id}','${postId}')">X</button>
        </li>`;
    });
}

function deleteComment(id,postId){
    comments=comments.filter(c=>c.id!==id);
    renderComments(postId);
}
