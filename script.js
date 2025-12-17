
$(document).ready(function() {
    
    var mealData = {
        '001': {
            title: 'Pasta Carbonara',
            image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&h=600&fit=crop',
            ingredients: [
                '400г спагети',
                '200г панчета',
                '4 јајца',
                '100г пармезан',
                '2 чешниња лук',
                'Сол и бибер'
            ],
            nutrition: {
                'Калории': '650 kcal',
                'Протеини': '28g',
                'Јаглехидрати': '75g',
                'Масти': '25g'
            },
            instructions: [
                'Свари ги спагетите во солена вода.',
                'Попржи ја панчетата.',
                'Измешај ги јајцата со пармезан.',
                'Исцеди ги спагетите и додај во панчета.',
                'Додај ја мешавината од јајца.',
                'Мешај за да се создаде сос.',
                'Зачини со бибер.'
            ]
        },
        '002': {
            title: 'Грчка Салата',
            image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=600&fit=crop',
            ingredients: [
                '4 домати',
                '2 краставици',
                '1 црвен кромид',
                '200г фета',
                '100г маслинки',
                '3 лажици маслиново масло',
                'Оригано'
            ],
            nutrition: {
                'Калории': '280 kcal',
                'Протеини': '12g',
                'Јаглехидрати': '15g',
                'Масти': '20g'
            },
            instructions: [
                'Исечи ги доматите и краставиците.',
                'Нареди ги во голема садина.',
                'Додади го кромидот и маслинките.',
                'Ставете ја фета на врв.',
                'Премачкај со маслиново масло.',
                'Зачини со оригано.'
            ]
        },
        '003': {
            title: 'Чоколадна Лава Торта',
            image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&h=600&fit=crop',
            ingredients: [
                '200г чоколада',
                '150г путер',
                '3 јајца',
                '100г шеќер',
                '50г брашно',
                'Ванила'
            ],
            nutrition: {
                'Калории': '450 kcal',
                'Протеини': '8g',
                'Јаглехидрати': '42g',
                'Масти': '28g'
            },
            instructions: [
                'Загреј ја рерната на 200°C.',
                'Растопи ја чоколадата со путерот.',
                'Измати ги јајцата со шеќер.',
                'Додај ја чоколадата.',
                'Внеси го брашното.',
                'Излеј во калапи.',
                'Пеци 12-14 минути.'
            ]
        },
        '004': {
            title: 'Лосос на Скара',
            image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop',
            ingredients: [
                '4 филета лосос',
                '2 лажици маслиново масло',
                '2 лимони',
                '3 чешниња лук',
                'Розмарин',
                'Сол и бибер'
            ],
            nutrition: {
                'Калории': '350 kcal',
                'Протеини': '35g',
                'Јаглехидрати': '3g',
                'Масти': '22g'
            },
            instructions: [
                'Маринирај го лососот 30 минути.',
                'Загреј ја скарата.',
                'Зачини со сол и бибер.',
                'Пржи 4-5 минути од секоја страна.',
                'Послужи со лимон.'
            ]
        },
        '005': {
            title: 'Тајландско Зелено Кари',
            image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&h=600&fit=crop',
            ingredients: [
                '500г пилешко',
                '2 лажици кари паста',
                '400мл кокосово млеко',
                'Зеленчук',
                'Риба сос',
                'Босилек'
            ],
            nutrition: {
                'Калории': '480 kcal',
                'Протеини': '32g',
                'Јаглехидрати': '35g',
                'Масти': '24g'
            },
            instructions: [
                'Загреј масло во тиган.',
                'Додај кари паста.',
                'Додај пилешко.',
                'Излеј кокосово млеко.',
                'Додади зеленчук.',
                'Готви 10 минути.',
                'Служи со ориз.'
            ]
        },
        '006': {
            title: 'Пица Маргарита',
            image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&h=600&fit=crop',
            ingredients: [
                '300г тесто',
                '200г домат сос',
                '250г моцарела',
                'Босилек',
                'Маслиново масло',
                'Сол и бибер'
            ],
            nutrition: {
                'Калории': '580 kcal',
                'Протеини': '25g',
                'Јаглехидрати': '68g',
                'Масти': '22g'
            },
            instructions: [
                'Загреј рерна на 250°C.',
                'Раскачи го тестото.',
                'Нанеси домат сос.',
                'Распореди моцарела.',
                'Пеци 10-12 минути.',
                'Додај свежа босилек.'
            ]
        }
    };

    $('.meal-card').hover(
        function() {
            $(this).find('.meal-id-overlay').show();
        },
        function() {
            $(this).find('.meal-id-overlay').hide();
        }
    );

    $('.meal-btn').click(function() {
        var mealId = $(this).data('meal-id');
        var meal = mealData[mealId];
        
        $('#modal-image').attr('src', meal.image);
        $('#modal-title').text(meal.title);
        
        $('#modal-ingredients').empty();
        for (var i = 0; i < meal.ingredients.length; i++) {
            $('#modal-ingredients').append('<li>' + meal.ingredients[i] + '</li>');
        }
        
        $('#modal-nutrition').empty();
        for (var key in meal.nutrition) {
            $('#modal-nutrition').append(
                '<div class="nutrition-item">' +
                '<div class="nutrition-label">' + key + '</div>' +
                '<div class="nutrition-value">' + meal.nutrition[key] + '</div>' +
                '</div>'
            );
        }
        
        $('#modal-instructions').empty();
        for (var i = 0; i < meal.instructions.length; i++) {
            $('#modal-instructions').append('<li>' + meal.instructions[i] + '</li>');
        }
        
        $('#modal-overlay').addClass('active');
        $('body').css('overflow', 'hidden');
    });

    $('.modal-close').click(function() {
        $('#modal-overlay').removeClass('active');
        $('body').css('overflow', 'auto');
    });

    $('#modal-overlay').click(function(e) {
        if (e.target === this) {
            $('#modal-overlay').removeClass('active');
            $('body').css('overflow', 'auto');
        }
    });

    $(document).keydown(function(e) {
        if (e.key === 'Escape') {
            $('#modal-overlay').removeClass('active');
            $('body').css('overflow', 'auto');
        }
    });

    $('.meal-image').click(function() {
        var mealId = $(this).data('meal-id');
        window.open('gallery.html?meal=' + mealId, '_blank');
    });
});
