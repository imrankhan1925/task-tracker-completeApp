"use server";
import { revalidatePath } from "next/cache";
import prisma from "../prisma";
import { signIn } from "next-auth/react";
// 
export async function handleSignIn2(email, password) {
  if (!email || !password) {
    // Check if either email or password is missing
    return "error";
  }

  try {
    // //("iam in signin so ", email, password);
    // const user = await prisma.$queryRaw`select * from user where email=${email}`;
    const user = await prisma.user.findMany({
      where: {
        email: email, // replace email with the actual email variable you want to search for
      },
    });
    //("returning object from get email is ", user);
    if (!user) {
      //('User with the provided email does not exist')
      return "error";
    }

    // const isPasswordCorrect = await verifyPassword(password, user.password);

    if (String(password) === user[0].password) {

      return user;
    } else {
      // //(" Password is incorrect",password,user,user[0].password)
      return "password";
    }
  } catch (error) {
    ////('exceptiont')

    // console.error("Error:", error);
    return "error";
  }
}


export async function getProfile(userId) {
  const user = await prisma.user.findMany({
    where: {
      "userId": parseInt(userId), // Ensure userId is converted to an integer
    },
    select: {
      profile: true,
    },
  });

  // //("profile is this ", user);
  return user;
}


export async function setProfile(userId) {
  const profile = await prisma.$queryRaw`
  update "user" set profile='completed' where "userId"=${parseInt(userId)}`;
  //("profile is seeted ", profile);
  // return profile;
};



export async function getPrograms() {
  const programs = await prisma.$queryRaw`
  select * from program`;
  // //("all programs are ", programs);
  return programs;
};


export async function getSubjectsWithProgId(programId) {
  const user = await prisma.$queryRaw`
  SELECT s.name, spj.*
FROM Subject s
JOIN Subject_Program_Join spj ON s."subId" = spj."subId"
WHERE spj."progId" =CAST(${programId} AS INTEGER )`;
  //("data of all subjects  ", user);
  await prisma.$disconnect();

  return user;
}
// export async function allSubjectsOFAllPrograms()
// {
//   const result =await prisma.$queryRaw`
//     SELECT p."progId", s.name
//       FROM Subject_Program_Join psj
//       JOIN Program p ON psj."progId" = p."progId"
//       JOIN Subject s ON psj."subId" = s."subId"
//   `
//   //("data of all subjects of all programs is ",result);
//   const programsWithSubjects = {};
//     result.forEach(row => {
//       const { progId, name } = row;
//       if (!programsWithSubjects[progId]) {
//         programsWithSubjects[progId] = [];
//       }
//       programsWithSubjects[progId].push(name);
//     });

//     //(programsWithSubjects);
//   return programsWithSubjects;
// }

export async function allSubjectsOFAllPrograms() {
  try {
    const results = await prisma.$queryRaw`
      SELECT p."progId", s."subId", s.name
      FROM Subject_Program_Join psj
      JOIN Program p ON psj."progId" = p."progId"
      JOIN Subject s ON psj."subId" = s."subId"
    `;

    const programsWithSubjects = {};
    results.forEach(row => {
      const { progId, subId, name } = row;
      if (!programsWithSubjects[progId]) {
        programsWithSubjects[progId] = [];
      }
      programsWithSubjects[progId].push({ name, subId, progId });
    });

    //("Data of all subjects of all programs is ", programsWithSubjects);
    return programsWithSubjects;
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}





export async function storeUserSubjects(userId, subjects, progId) {
  try {
    //(userId, subjects, progId);
    const id = parseInt(userId, 10);
    for (let i = 0; i < subjects.length; i++) {
      const result = await prisma.$queryRaw`
        INSERT INTO UserSubjectProgramJoin ("userId", "subId", "progId")
        VALUES (${id}, ${subjects[i].subId}, ${parseInt(progId)})
        RETURNING *`; // Using RETURNING * to get inserted data if needed
      ////("Data inserted for subId:", subjects[i].subId, result);
    }
    // //("Data inserted successfully.");
    return "success"; // Return the inserted data
  } catch (error) {
    console.error("Error:", error);
    return "error";
  }
  finally {
    await prisma.$disconnect();
  }
}



export async function allSubjectsOfUser(userId) {
  if (userId === undefined) {
    return [];
  }
  const id = parseInt(userId);
  const subjectsForUser = await prisma.usersubjectprogramjoin.findMany({
    where: {
      "userId": id, // Replace with the actual userId you want to query
    },
  });
  var subjects = []
  for (var i = 0; i < subjectsForUser.length; i++) {
    const one = await prisma.subject.findUnique({
      where: {
        subId: subjectsForUser[i].subId,
      },
    })
    subjects.push(one);
  }

  await prisma.$disconnect();

  return subjects;
}
export async function allStatus(userId) {
  const progForUser = await prisma.usersubjectprogramjoin.findMany({
    where: {
      "userId": parseInt(userId), // Replace with the actual userId you want to query
    },
  });
  //console.log("prog for user is ", progForUser);
  const progId = progForUser[0].progId;
  const allstatus = await prisma.$queryRaw`select * from status where "name" != ${'Complete'}`;
  const allpriorities = await prisma.$queryRaw`select * from Priority`;
  const alltypes = await prisma.$queryRaw`select * from type WHERE "progId" = ${parseInt(progId)}`;
  await prisma.$disconnect();

  return { allstatus, allpriorities, alltypes };
}


export async function allUser(userId) {
  try {
    const allUsers = await prisma.$queryRaw`SELECT * FROM "user" WHERE "userId" != ${parseInt(userId)}`;
    return allUsers;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
  finally {
    await prisma.$disconnect();

  }
}



export async function insertTask(title, description, created_at, statusId, typeId, taskType, priorityId, due_date, subId, userId) {
  try {
    if (title.length > 0) {
    //  console.log(title, description, new Date(created_at), statusId, typeId, taskType, priorityId, due_date, subId, userId);
      const result = await prisma.task.create({
        data: {
          title,
          description,
          created_at: new Date(created_at),
          statusId: parseInt(statusId),
          typeId: parseInt(typeId),
          priorityId: parseInt(priorityId),
          due_date: new Date(due_date), // Assuming due_date is a Date object or a valid date string
          subId: parseInt(subId),
          userId: parseInt(userId),
          typeOther: taskType
        }
      });
     // console.log("task id that is added is ", result);
      const id = result.taskId;
      return id;
    }
  } catch (error) {
    console.error('Error inserting task:', error);
    throw error;
  }
  finally {
    await prisma.$disconnect();

  }
}
export async function insertAttachement(taskId, names, srcUrl) {
  if (taskId != null) {
    for (var i = 0; i < names.length; i++) {
      const r = await prisma.attachment.create({
        data: {
          name: names[i],
          srcUrl: srcUrl[i].url,
          taskId: taskId
        }
      });
      //("attachement is inserted ", r);
    }
  }
  //("attachements are inserted ");
  return taskId;
}

export async function getAttachements(taskId) {
  const all = await prisma.$queryRaw`select * from attachment where "taskId"=${taskId}`;
  return all;
}
export async function deleteAttachement(attId) {
  const all = await prisma.$queryRaw`delete from attachment where "attId"=${attId}`;
  return all;
}

// export async function updateTask(dd,title, description, created_at, statusId, typeId, priorityId, due_date, subId, userId, taskId) {
//   try {
//     const d=Date.parse(dd);
//     //("data is selected fr update is",d);

//     const result = await prisma.task.update({
//       where: {
//         taskId: parseInt(taskId)
//       },
//       data: {
//         title: title,
//         description: description,
//         statusId: statusId,
//         typeId: typeId,
//         priorityId: priorityId,
//         due_date: due_date,
//         subId: subId,
//         userId: parseInt(userId)
//       }
//     });

//     //("Updated task:", result);
//     return result;
//   } catch (error) {
//     console.error('Error updating task:', error);
//     throw error;
//   }
//   finally{
//     await prisma.$disconnect();

//   }
// }
export async function updateTask(dd, title, description, typeOther, created_at, statusId, typeId, priorityId, due_date, subId, userId, taskId) {
  try {
 
    const result = await prisma.task.update({
      where: {
        taskId: parseInt(taskId)
      },
      data: {
        title: title,
        description: description,
        statusId: statusId,
        typeId: typeId,
        priorityId: priorityId,
        due_date: due_date, // Update the task with the updated due_date
        subId: subId,
        userId: parseInt(userId),
        typeOther: typeOther
      }
    });

    //("Updated task:", result);
    return result;
  } catch (error) {
    console.error('Error updating task:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

export async function allTasksOfUser(userId) {
  const id = parseInt(userId);
  try {
  
    const alldata = await prisma.$queryRaw`
    SELECT 
      t."taskId",
      t.title,
      t.description,
      t.due_date,
      t."typeOther",
      p.name AS pname,
      p.color AS pcolor,
      p.bgcolor AS bcolor,
      p."priorityId" AS pid,       
      s.name AS sname, 
      s.color AS scolor,
      s."statusId" AS sid,       
      sub.name AS subname,
      sub."subId" AS subId,       
      ty.name AS tname,
      ty."typeId" AS tid,
      u.name AS uname,
      a.days  
    FROM 
      task t
    JOIN 
      priority p ON t."priorityId" = p."priorityId"
    JOIN 
      status s ON t."statusId" = s."statusId"
    JOIN 
      subject sub ON t."subId" = sub."subId"
    JOIN 
      type ty ON t."typeId" = ty."typeId"
    JOIN
      "user" u ON u."userId" = t."userId"
    LEFT JOIN
      reminder a ON t."taskId" = a."taskId"
    WHERE 
      t."userId" = ${id} 
    Order by t.due_date DESC`;

    // console.log(alldata)
    //  //("all data is ",alldata);
    return alldata;
  } catch (error) {
    console.error("Error fetching tasks:", error);
    throw error; // Throw the error to handle it at a higher level
  }
  finally {
    await prisma.$disconnect();

  }
}

export async function makeCompleteTask(task) {

  const result = await prisma.$executeRaw`UPDATE task SET "statusId" = 3 WHERE "taskId" = ${task.taskId} `;

  //("Task deleted successfully", result);
  await prisma.$disconnect();
 // console.log("make complete task", result);
  return result;
}
export async function getNotification(userId) {
  try {
    //("hi iam in getting data of notification",userId);

    const reminders = await prisma.$queryRaw`
    SELECT t.due_date,r.days,r.status
    FROM reminder r
    JOIN Task t ON r."taskId" = t."taskId"
    WHERE t."userId" = ${parseInt(userId)} and r.status='pending' `;
    //("all reminders are ",reminders);
    const currentDate = new Date();
    const activeReminders = reminders.filter(reminder => {
      const dueDate = new Date(reminder.due_date);
      const timeDifference = dueDate.getTime() - currentDate.getTime();
      const differenceInDays = timeDifference / (1000 * 3600 * 24); // Convert milliseconds to days
      //("reminder days", reminder.days, differenceInDays);
      return reminder.days >= differenceInDays;
    });

    //("Active reminders:", activeReminders);
    if (activeReminders.length === 0) {
      const taskSendMe = await prisma.$queryRaw`
    SELECT "notId"
    FROM Notification 
    WHERE "receiverStatus" ='pending' and "receiverId"=${parseInt(userId)}
     LIMIT 1`;
      //(taskSendMe);
      if (taskSendMe.length === 0) {
        //("return false");

        return false;
      }
      return true;
    }
    //("return true");
    return true;
  } catch (error) {
    console.error("Error fetching notifications:", error);
  }
}


export async function subPrioStatType(subId, priorityId, statusId, typeId) {
  const sid = parseInt(subId);
  const pid = parseInt(priorityId);
  const stid = parseInt(statusId);
  const tid = parseInt(typeId);

  const subject = await prisma.$queryRaw`select * from subject where "subId" = ${sid} `;
  const status = await prisma.$queryRaw`select * from status where "statusId" = ${stid} `;
  const priority = await prisma.$queryRaw`select * from priority where "priorityId" = ${pid} `;
  const type = await prisma.$queryRaw`select * from type where "typeId"=${tid} `;
  await prisma.$disconnect();

  return { subject, status, priority, type };
}


export async function allStatusPriority() {
  const status = await prisma.$queryRaw`SELECT * FROM status WHERE name != "Complete"`;
  const priority = await prisma.$queryRaw`select * from priority`;
  await prisma.$disconnect();
//console.log("alls status are ",status);
  return { status, priority };
}

export async function sendTask(senderId, receiverEmail, task) {
  if (receiverEmail) {
    const receiverId = await prisma.$queryRaw`select "userId" from "user" where email=${receiverEmail}`;
    //console.log("hi", receiverId);
    if (receiverId.length && receiverId[0].userId && receiverId[0].userId != senderId) {

      const result = await prisma.$queryRaw`
     INSERT INTO Notification("senderStatus", "taskId", "receiverId", "senderId", "receiverStatus")
    VALUES('pending', ${task.taskId}, ${parseInt(receiverId[0].userId)}, ${parseInt(senderId)}, 'pending')`;
      await prisma.$disconnect();
     // console.log("success");
      return "success";
    }
    else {
      await prisma.$disconnect();

      return "failed";
    }

  }
  else {
    await prisma.$disconnect();

    return "error";
  }
}


export async function taskShareByMe(senderId) {
  try {
    const result = await prisma.$queryRaw`
    SELECT
    n."notId",
      u.name AS "shareWith",
        t.title AS "title",
      t."taskId" AS "taskId",
        t.due_date,
        t."typeOther",
        t.description,
        s.name AS "subname",
          st.name AS "sname",
            st.color AS "scolor",
              p.name AS "pname",
              p.bgcolor AS bcolor,
                p.color AS "pcolor",
                ty.name AS "tname",
                n."senderStatus"
    FROM 
        Notification n
    JOIN 
        Task t ON n."taskId" = t."taskId"
    JOIN 
        Priority p ON t."priorityId" = p."priorityId"
    JOIN 
        Subject s ON t."subId" = s."subId"
    JOIN 
        Status st ON t."statusId" = st."statusId"
        JOIN 
      type ty ON t."typeId" = ty."typeId"
    JOIN
    "user" u ON n."receiverId" = u."userId"
    WHERE
    n."senderId" = ${parseInt(senderId)} `;


    return result;
  } catch (error) {
    console.error('Error fetching shared tasks:', error);
    throw error;
  }
  finally {
    await prisma.$disconnect();

  }
}


export async function taskShareWithMe(receiverId) {
  try {
    const result = await prisma.$queryRaw`
    SELECT
    t."taskId",
      u.name AS "shareBy",
        t.title AS "title",
          t.due_date,
        t."typeOther",
        t.description,
        s.name AS "subname",
          st.name AS "sname",
            st.color AS "scolor",
              p.name AS "pname",
              p.bgcolor AS bcolor,
                p.color AS "pcolor",
                ty.name AS "tname",
            n."receiverStatus",
              n.clone,
              n."notId"
    FROM 
        Notification n
    JOIN 
        Task t ON n."taskId" = t."taskId"
    JOIN 
        Subject s ON t."subId" = s."subId"
    JOIN 
        Priority p ON t."priorityId" = p."priorityId"
    JOIN 
        Status st ON t."statusId" = st."statusId"
        JOIN 
      type ty ON t."typeId" = ty."typeId"
    JOIN
    "user" u ON n."senderId" = u."userId"
    WHERE
    n."receiverId" = ${parseInt(receiverId)} `;

    //  //("Tasks with cloned property:", result);
    return result;
  } catch (error) {
    // Handle the error, for example, log it or throw an exception
    console.error('Error fetching shared tasks:', error);
    return null;
  }
  finally {
    await prisma.$disconnect();

  }
}



export async function makeClone(task2, userId, noteId) {
  //("iam in make cloned");
  try {
    var task = await prisma.$queryRaw`select * from task where "taskId" = ${task2.taskId} `;
    //("task is to make clone is ", task);
    task = task[0];
    const result = await insertTask(task.title, task.description, task.created_at, task.statusId, task.typeId,task.typeOther, task.priorityId, task.due_date, task.subId, userId);
    // const result = await prisma.$queryRaw`
    //     INSERT INTO Task(title, description, "statusId", "typeId", "priorityId", due_date, "subId", "userId")
    // VALUES(${task.title}, ${task.description}, ${task.statusId}, ${task.typeId}, ${task.priorityId}, ${task.due_date}, ${task.subId}, ${parseInt(userId)})`;
    const r = await prisma.$executeRaw`
    UPDATE notification
    SET clone = 'cloned'
    WHERE "notId" = ${noteId} `;
    revalidatePath('/alltasks');
    //console.log("task id of cloned task is ", result);
    const res = await prisma.$queryRaw`
    INSERT INTO Attachment (name, "srcUrl", "taskId")
    SELECT name, "srcUrl", ${result} AS taskId
    FROM Attachment
    WHERE "taskId" = ${task2.taskId};
    `
    return result;
  } catch (error) {
    console.error('Error inserting task:', error);
    throw error;
  }
  finally {
    await prisma.$disconnect();

  }
}


export async function deleteNotification(task) {
  // Check receiverStatus before updating senderStatus
  const checkReceiverStatus = await prisma.$queryRaw`
    SELECT "receiverStatus"
    FROM Notification
    WHERE "notId" = ${task.notId}
  `;
  if (checkReceiverStatus[0].receiverStatus === 'viewed') {
    // If receiver has viewed the notification, delete it
    await prisma.$executeRaw`
      DELETE FROM Notification
      WHERE "notId" = ${task.notId}
    `;
  } else {
    // Update senderStatus to 'viewed'
    const result = await prisma.$executeRaw`
      UPDATE Notification
      SET "senderStatus" = 'viewed'
      WHERE "notId" = ${task.notId}
    `;

    await prisma.$disconnect();

    return result;
  }
}

export async function deleteNotificationFromReceiver(task) {
  // Check senderStatus before updating receiverStatus
  const checkSenderStatus = await prisma.$queryRaw`
    SELECT "senderStatus"
    FROM Notification
    WHERE "notId" = ${task.notId}
  `;
  if (checkSenderStatus[0].senderStatus === 'viewed') {
    // If sender has viewed the notification, delete it
    await prisma.$executeRaw`
      DELETE FROM Notification
      WHERE "notId" = ${task.notId}
    `;
  } else {
    // Update receiverStatus to 'viewed'
    const result = await prisma.$executeRaw`
      UPDATE Notification
      SET "receiverStatus" = 'viewed'
      WHERE "notId" = ${task.notId}
    `;

    await prisma.$disconnect();

    return result;
  }
}


export async function insertRemindTask(days, taskId) {
  try {
    const result = await prisma.$queryRaw`
    INSERT INTO reminder(days, status, "taskId")
    VALUES(${parseInt(days)}, 'pending', ${parseInt(taskId)})
    ON CONFLICT("taskId")
    DO UPDATE SET days = EXCLUDED.days, status = 'pending';
    `;
   // console.log("rmicder days set id ", result);
    return result;
  } catch {
    return "error occur";
  }
}



export async function allReminder(userId) {
  try {
    const result = await prisma.$queryRaw`
    SELECT
    r."remId",
      r.status,
      r.days,
      t.title AS "title",
      t."taskId" AS "taskId",
        t.due_date,
        t."typeOther",
        t."taskId",
        t.description,
        s.name AS "subname",
          st.name AS "sname",
            st.color AS "scolor",
              p.name AS "pname",
                p.color AS "pcolor",
                p.bgcolor AS bcolor,
                ty.name AS "tname"
    FROM 
        Reminder r
    JOIN 
        Task t ON r."taskId" = t."taskId"
    JOIN 
        Subject s ON t."subId" = s."subId"
    JOIN 
        Priority p ON t."priorityId" = p."priorityId"
    JOIN 
        Status st ON t."statusId" = st."statusId"
        JOIN 
      type ty ON t."typeId" = ty."typeId"
    WHERE
    t."userId" = ${parseInt(userId)} `;

    // Logging for debugging purposes
    // //("Data selected from reminder:", result);

    return result;
  } catch (error) {
    console.error('Error fetching reminders:', error);
    throw error;
  }
  finally {
    await prisma.$disconnect();

  }
}

export async function deleteReminder(task) {
  const result = await prisma.$executeRaw`
        DELETE FROM Reminder
      WHERE "remId" = ${task.remId}
  `;
  await prisma.$disconnect();

  return result;
}