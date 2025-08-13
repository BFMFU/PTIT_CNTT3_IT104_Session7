let users = [];
let globalPostId = 1;
class User {
    constructor(id, post, follower) {
        this.id = id;
        this.posts = [];
        this.followers = [];
        if (post)
            this.posts.push(post);
        if (follower)
            this.followers.push(follower);
    }
    createPost(content) {
        let postId = `${globalPostId++}`;
        let post = new Post(postId, this.id, content);
        this.posts.push(post);
    }
    comment(postId, commentContent) {
        for (let user of users) {
            let post = user.posts.find((s) => s.id === postId);
            if (post) {
                let commentId = `${post.comments.length + 1}`;
                let newComment = new Comment(commentId, this.id, commentContent);
                post.addComment(newComment);
                return;
            }
        }
        console.log(`Không tìm thấy bài đăng có id ${postId}`);
    }
    follow(user) {
        if (user.id === this.id) {
            console.log("Không thể tự theo dõi chính mình.");
            return;
        }
        if (this.followers.some((f) => f.id === user.id)) {
            console.log(`Bạn đã theo dõi ${user.id} trước đó.`);
            return;
        }
        this.followers.push(user);
        console.log(`Bạn đã theo dõi ${user.id} thành công.`);
    }
    likePost(postId) {
        for (let user of users) {
            let post = user.posts.find((p) => p.id === postId);
            if (post) {
                post.addLike(this.id);
                return;
            }
        }
        console.log(`Không tìm thấy bài đăng có id ${postId}`);
    }
    viewFeed() {
        let feed = [];
        for (let user of this.followers) {
            feed.push(...user.posts);
        }
        console.log(`Bảng tin của ${this.id}:`);
        for (let post of feed) {
            console.log(`- ${post.userId}: ${post.content}`);
        }
    }
}
class Post {
    constructor(id, userId, content, like, comment) {
        this.id = id;
        this.likes = [];
        this.comments = [];
        this.userId = userId;
        this.content = content;
        if (like)
            this.likes.push(like);
        if (comment)
            this.comments.push(comment);
    }
    addLike(userId) {
        let index = users.findIndex((u) => u.id === userId);
        if (index !== -1) {
            this.likes.push(users[index]);
        }
        else {
            console.log(`Không tồn tại id ${userId} trong mảng toàn bộ người dùng`);
        }
    }
    addComment(comment) {
        this.comments.push(comment);
    }
}
class Comment {
    constructor(id, userId, content, reply) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.replies = [];
        if (reply)
            this.replies.push(reply);
    }
    addReply(reply) {
        this.replies.push(reply);
    }
}
