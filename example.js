const prisma = require("./prisma");

const get = async () => {
  //findMany, findFirst, findUnique, findUniqueOrThrow, findFirstOrThrow
  return await prisma.user.findMany({
    where: {
      name: "John Doe",
    },
  });
};

const post = async () => {
  //  create, createMany
  return await prisma.user.create({
    data: {
      name: "John Doe 2",
      email: "john.doe2@example.com",
      password: "password123",
    },
  });
};

const put = async () => {
  //  update, updateMany
  return await prisma.user.update({
    where: {
      email: "john.doe2@example.com",
    },
    data: {
      name: "John Doe Updated",
    },
  });
};

const del = async () => {
  //  delete, deleteMany
  return await prisma.user.delete({
    where: {
      email: "john.doe2@example.com",
    },
  });
};
