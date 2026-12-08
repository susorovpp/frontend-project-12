export default {
  channels: {
    addChannelButton: "Добавить канал",
    removeChannelButton: "Удалить",
    renameChannelButton: "Переименовать",
    title: "Каналы",
  },
  header: {
    logoutButton: "Выйти",
  },
  login: {
    errors: {
      unauthorized: "Неверные имя пользователя или пароль",
      unexpected: "Произошла ошибка. Пожалуйста, попробуйте еще раз",
    },
    navigation: {
      noAccount: "Ещё нет аккаунта?",
      signup: "Зарегистрироваться",
    },
    password: "Пароль",
    submit: "Вход",
    title: "Вход",
    username: "Имя пользователя",
  },
  messages: {
    alert: {
      text: "Не удалось отправить сообщение. Попробуйте ещё раз",
      title: "Ошибка при отправке сообщения",
    },
    ariaLabel: "Новое сообщение",
    header: {
      messageCount: "Сообщений",
    },
    newMessagePlaceholder: "Введите сообщение...",
    sendButton: "Отправить",
  },
  modals: {
    addChannel: {
      alert: {
        text: "Попробуйте ещё раз",
        title: "Не удалось создать канал",
      },
      cancelButton: "Отмена",
      channelName: "Название канала",
      submitButton: "Добавить",
      title: "Добавить канал",
    },
    removeChannel: {
      alert: {
        text: "Попробуйте ещё раз",
        title: "Не удалось удалить канал",
      },
      cancelButton: "Отмена",
      confirmationMessageText:
        "Все сообщения канала также будут удалены. Это действие нельзя отменить.",
      confirmationMessageTitle: "Вы уверены, что хотите удалить канал?",
      submitButton: "Удалить",
      title: "Удалить канал",
    },
    renameChannel: {
      alert: {
        text: "Попробуйте ещё раз",
        title: "Не удалось переименовать канал",
      },
      cancelButton: "Отмена",
      channelName: "Новое название канала",
      submitButton: "Переименовать",
      title: "Переименовать канал",
    },
  },
  signup: {
    confirmPassword: "Подтвердите пароль",
    errors: {
      conflict: "Пользователь с таким именем уже существует",
      passwordLength: "Пароль должен содержать не менее 6 символов",
      passwordsMustMatch: "Пароли не совпадают",
      unexpected: "Произошла ошибка. Пожалуйста, попробуйте еще раз",
      usernameLength: "Значение должно иметь 3-20 символов",
    },
    navigation: {
      hasAccount: "Есть аккаунт?",
      login: "Войти",
    },
    password: "Пароль",
    submit: "Зарегистрироваться",
    title: "Регистрация",
    username: "Имя пользователя",
  },
  validation: {
    channelNameLength: "Значение должно иметь 3-20 символов",
    channelNameUnique: "Название канала уже используется",
    isNotEmptyMessage: "Сообщение не может быть пустым",
  },
  notifications: {
    errors: {
      network: {
        title: "Ошибка соединения",
        message: "Проверьте подключение к интернету",
      },
      loadData: {
        title: "Не удалось загрузить данные",
        message: "Попробуйте ещё раз",
      },
      http: {
        title: "Ошибка запроса",
        message: "Код ошибки: {{status}}",
      },
    },
    success: {
      channelCreated: "Канал успешно создан",
      channelRenamed: "Канал успешно переименован",
      channelRemoved: "Канал успешно удалён",
    },
  },
};
