document.addEventListener('DOMContentLoaded', function () {
  const pics = document.getElementById('pics');
  const favourites = document.getElementById('favourites');
  const actionsList = document.getElementById('actions');
  const counter = document.getElementById('counter');

  const images = document.querySelectorAll('#pics img');
  const totalImages = images.length;
  let favouriteCount = 0;
  let remaining = totalImages;


  const originalOrder = Array.from(images);

  
  function updateCounter() {
    if (counter) {
      counter.textContent = `Remaining images to select: ${remaining}`;
    }
  }

  
  function logAction(message) {
    const li = document.createElement('li');
    li.textContent = message;
    actionsList.appendChild(li);
  }

  updateCounter();

  
  pics.addEventListener('click', function (e) {
    if (e.target.tagName !== 'IMG') return;

    const img = e.target;

   
    if (img.dataset.selected === 'true') return;

   
    img.dataset.selected = 'true';
    favouriteCount++;
    remaining--;

    img.style.border = '3px solid green';

    favourites.appendChild(img);

  
    logAction(`Moved ${img.src} to favorites`);

   
    const imgIndex = originalOrder.indexOf(img) + 1;
    alert(`Image ${imgIndex} selected as favorite number ${favouriteCount}`);

    
    if (remaining === 0) {
      alert('All images have been selected!');
    }

    updateCounter();
  });

 
  favourites.addEventListener('click', function (e) {
    if (e.target.tagName !== 'IMG') return;

    const img = e.target;

    img.dataset.selected = 'false';
    img.style.border = '';
    favouriteCount--;
    remaining++;

   
    const imgOriginalIndex = originalOrder.indexOf(img);
    let inserted = false;

    const currentPics = Array.from(pics.querySelectorAll('img'));
    for (let i = 0; i < currentPics.length; i++) {
      const currentIndex = originalOrder.indexOf(currentPics[i]);
      if (imgOriginalIndex < currentIndex) {
        pics.insertBefore(img, currentPics[i]);
        inserted = true;
        break;
      }
    }

    if (!inserted) {
      pics.appendChild(img);
    }

  
    logAction(`Reverted ${img.src} back to the main list`);

    updateCounter();
  });

 
  images.forEach(img => {
    if (img.alt) {
      img.title = img.alt;
    }
  });
});