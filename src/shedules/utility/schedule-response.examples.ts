export const scheduleResponseExamples = {
  create: {
    schedule: {
      id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      title: 'morning routine',
      user: {
        id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        name: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        roles: ['user'],
      },
    },
  },

  findOne: {
    id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    title: 'morning routine',
    user: {
      id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      name: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      roles: ['user'],
    },
    scheduleItems: [
      {
        id: '8e3b7c31-140f-4e31-8b10-a645bc8412de',
        position: 1,
        schedule: {
          id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
          title: 'morning routine',
        },
        visualItem: {
          id: 'a52e8704-bc5f-4552-8e84-4b88555ca860',
          url: 'https://example.com/image.png',
          type: 'photo',
          word: 'brush teeth',
          shedule: {
            id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
            title: 'morning routine',
          },
        },
      },
    ],
  },

  findAllByUser: {
    schedule: [
      {
        id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        title: 'morning routine',
        scheduleItems: [
          {
            id: '8e3b7c31-140f-4e31-8b10-a645bc8412de',
            position: 1,
            schedule: {
              id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
              title: 'morning routine',
            },
            visualItem: {
              id: 'a52e8704-bc5f-4552-8e84-4b88555ca860',
              url: 'https://example.com/image.png',
              type: 'photo',
              word: 'brush teeth',
              shedule: {
                id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
                title: 'morning routine',
              },
            },
          },
        ],
      },
    ],
    userData: {
      id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      name: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      roles: ['user'],
    },
  },

  update: {
    id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    title: 'updated morning routine',
    user: {
      id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      name: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      roles: ['user'],
    },
    scheduleItems: [],
  },

  remove: {
    status: 'ok',
    message: 'The schedule morning routine has been removed succesfully',
  },
};
