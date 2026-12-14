//~ 2. innerText -->get or set html content

// let section = document.getElementByTagName('section')[0]
// section.innerText = '<h1>Hello Javascript</h1>'

// 3.inserting Styling

// let section = document.getElementsByTagName('section')[0];

// section.style.color = "red";
// section.style.backgroundColor = "yellow";
// section.style.fontSize = "70px";

// ! Modifying Attributes

//~ getAttribute

// let image = document.getElementsByTagName('img')[0]
// console.log(image.getAttribute('src'));
// console.log(image.getAttribute('alt'));

// SetAttribute

// Image.setAttribute("src",'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9NCgiBTWTKyVWtMbF-pnBh2fPhImOhbDx9BxvHD7sQw&s=10')


//! removeAttribute

// let image = document.getElementsByTagName('img')[0]
// image.removeAttribute('src')


//! hasAttribute

// console.log(Image.hasAttribute("src"));

// Image.hasAttribute('src')


//! creating html element form js

// let head = document.createElement('h1')
// head.innerText ="hello js"
// document.body.append(head)

//! create a video tag

// let video = document.createElement('video')
// video.src ="https://media.istockphoto.com/id/1253263447/video/beautiful-summer-morning-in-the-forest-sun-rays-break-through-the-foliage-of-magnificent.mp4?s=mp4-640x640-is&k=20&c=g0XCZSy1Fo646q8Iy3EJ7Hkg3HB8CPSGpuK4rYQUfTY="
// video.controls = true;
// video.width = 400;
// video.height = 300
// document.body.append(video)


// let video1 = document.createElement('video');
// video1.setAttribute('src', 'https://www.w3schools.com/html/mov_bbb.mp4');
// video1.setAttribute('controls', '');
// video1.setAttribute('width', '500');

// let video2 = document.createElement('video');
// video2.setAttribute('src', 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4');
// video2.setAttribute('controls', '');
// video2.setAttribute('width', '500');

// document.body.appendChild(video1);
// document.body.appendChild(video2);