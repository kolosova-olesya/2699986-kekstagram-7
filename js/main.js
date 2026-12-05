var photoDescriptions = [
  'Прогулка в солнечный день',
  'Красивый вид из окна',
  'Новый снимок из поездки',
  'Немного летнего настроения',
  'Вечерняя прогулка'
];

var commentMessages = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

var commentNames = [
  'Артём',
  'Мария',
  'Иван',
  'Анна',
  'Дмитрий',
  'Ольга'
];

var commentId = 0;

var getRandomInteger = function (min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

var getRandomArrayElement = function (elements) {
  return elements[getRandomInteger(0, elements.length - 1)];
};

var createComment = function () {
  commentId++;

  var message = getRandomArrayElement(commentMessages);

  if (Math.random() < 0.5) {
    var secondMessage = getRandomArrayElement(commentMessages);

    while (secondMessage === message) {
      secondMessage = getRandomArrayElement(commentMessages);
    }

    message += ' ' + secondMessage;
  }

  return {
    id: commentId,
    avatar: 'img/avatar-' + getRandomInteger(1, 6) + '.svg',
    message: message,
    name: getRandomArrayElement(commentNames)
  };
};

var createPhotoDescription = function (id) {
  var comments = [];
  var commentsCount = getRandomInteger(0, 30);

  for (var i = 0; i < commentsCount; i++) {
    comments.push(createComment());
  }

  return {
    id: id,
    url: 'photos/' + id + '.jpg',
    description: getRandomArrayElement(photoDescriptions),
    likes: getRandomInteger(15, 200),
    comments: comments
  };
};

var photos = [];

for (var i = 1; i <= 25; i++) {
  photos.push(createPhotoDescription(i));
}

console.log(photos);