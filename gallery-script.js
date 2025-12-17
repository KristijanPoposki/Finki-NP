
$(document).ready(function() {
    
    var galleryImages = {
        '001': {
            title: 'Pasta Carbonara',
            images: [
                'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=1000',
                'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=1000',
                'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1000',
                'https://images.unsplash.com/photo-1608219992759-8d74ed8d76eb?w=1000',
                'https://images.unsplash.com/photo-1634149420970-99dbcafc3c2c?w=1000'
            ]
        },
        '002': {
            title: 'Грчка Салата',
            images: [
                'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1000',
                'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000',
                'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000',
                'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=1000',
                'https://images.unsplash.com/photo-1607532941433-304659e8198a?w=1000'
            ]
        },
        '003': {
            title: 'Чоколадна Лава Торта',
            images: [
                'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=1000',
                'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000',
                'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1000',
                'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=1000',
                'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1000'
            ]
        },
        '004': {
            title: 'Лосос на Скара',
            images: [
                'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1000',
                'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=1000',
                'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=1000',
                'https://images.unsplash.com/photo-1580959431804-b57a0c0c9e1e?w=1000',
                'https://images.unsplash.com/photo-1574484284002-952d92456975?w=1000'
            ]
        },
        '005': {
            title: 'Тајландско Зелено Кари',
            images: [
                'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=1000',
                'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1000',
                'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1000',
                'https://images.unsplash.com/photo-1517244683847-7456b63c5969?w=1000',
                'https://images.unsplash.com/photo-1505253149613-112d21d9f6a9?w=1000'
            ]
        },
        '006': {
            title: 'Пица Маргарита',
            images: [
                'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1000',
                'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000',
                'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000',
                'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=1000',
                'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=1000'
            ]
        }
    };

    var url = new URLSearchParams(window.location.search);
    var mealId = url.get('meal');
    
    if (!mealId || !galleryImages[mealId]) {
        $('#gallery-title').text('Грешка');
        return;
    }

    var meal = galleryImages[mealId];
    var currentIndex = 0;

    $('#gallery-title').text('Галерија - ' + meal.title);
    $('#totalNum').text(meal.images.length);

    for (var i = 0; i < meal.images.length; i++) {
        var thumb = $('<img class="thumbnail" src="' + meal.images[i] + '">');
        thumb.attr('data-index', i);
        thumb.click(function() {
            var index = $(this).data('index');
            showImage(index);
        });
        $('#thumbnails').append(thumb);
    }

    function showImage(index) {
        currentIndex = index;
        $('#currentImage').attr('src', meal.images[currentIndex]);
        $('#currentNum').text(currentIndex + 1);
        
        $('.thumbnail').removeClass('active');
        $('.thumbnail').eq(currentIndex).addClass('active');
        
        if (currentIndex === 0) {
            $('#prevBtn').prop('disabled', true);
        } else {
            $('#prevBtn').prop('disabled', false);
        }
        
        if (currentIndex === meal.images.length - 1) {
            $('#nextBtn').prop('disabled', true);
        } else {
            $('#nextBtn').prop('disabled', false);
        }
    }

    $('#nextBtn').click(function() {
        if (currentIndex < meal.images.length - 1) {
            showImage(currentIndex + 1);
        }
    });

    $('#prevBtn').click(function() {
        if (currentIndex > 0) {
            showImage(currentIndex - 1);
        }
    });

    $(document).keydown(function(e) {
        if (e.key === 'ArrowRight') {
            $('#nextBtn').click();
        } else if (e.key === 'ArrowLeft') {
            $('#prevBtn').click();
        }
    });

    showImage(0);
});
