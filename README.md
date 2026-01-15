## Course Project
Original repository provided by course instructor.
Implementation, testing, and documentation completed by me.



# Web Development Final Project - **Nomad**

Submitted by: **Nelson Gonzalez**

This web app: **allows users to create, view, search, sort, upvote, comment on, edit, and delete travel-related posts, with a modern design and background scenery to enhance the experience.**

Time spent: **8** hours spent in total

---

## Required Features

The following **required** functionality is completed:

- [x] **Web app includes a create form that allows the user to create posts**
  - Form requires users to add a post title
  - Form has the *option* to add:
    - Additional text content
    - An image via external image URL
- [x] **Web app includes a home feed displaying previously created posts**
  - Home feed displays previously created posts
  - Each post shows:
    - Creation time
    - Title
    - Upvote count
  - Clicking a post takes users to a detailed post page
- [x] **Users can view posts in different ways**
  - Users can sort posts by:
    - Creation time
    - Upvotes count
  - Users can search posts by title
- [x] **Users can interact with each post in different ways**
  - Each post has a separate detailed page displaying:
    - Content
    - Image (if available)
    - Comments
  - Users can leave comments under posts
  - Posts have an upvote button on the post page
    - Each click increases upvote count
    - Users can upvote any post any number of times
- [x] **A post that a user previously created can be edited or deleted from its post page**
  - Users can edit a post's title, content, or image URL
  - Users can delete a post

---

## Optional Features

The following **optional** features are implemented:

- [x] **Users can customize the interface**
  - Background image applied to all pages (home, create post, individual post, edit post)
  - Transparent containers and text shadowing for better readability
- [x] **Polished visual design**
  - Centered forms, hover animations, and responsive layout improvements
- [ ] Local image upload, pseudo-authentication, reposting posts, etc. *(Not yet implemented)*

---

## Additional Features

- [x] Added confirmation dialog when deleting a post ("Are you sure you want to delete this post?")
- [x] Persistent navbar at the top without scrolling cut-off
- [x] Clean, consistent visual styling across all pages
- [x] No horizontal scrolling issue
- [x] Responsive adjustment for navbar links to prevent cutoff on small screens

---

## Video Walkthrough


<img src='public/final1.gif'/>


<img src='public/final2.gif' />


<img src='public/final3.gif' />
---

## Notes

**Challenges:**
- Fixing the issue where the "Create New Post" link in the navbar was getting cut off
- Making the entire app have the same background image with a readable layout (text shadows, transparent boxes)
- Ensuring edit, delete, comment, and upvote features worked across pages smoothly
- Making sure styling is consistent between home, post, create, and edit pages

## Netlify Deployment


[Live Site](https://enchanting-crisp-35cf04.netlify.app/)


