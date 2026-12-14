require('dotenv').config();
const bcrypt = require('bcryptjs');
const {
  sequelize,
  User,
  Location,
  Room,
  Review,
  Ticket
} = require('./models');

const seedData = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('✅ Đã kết nối TiDB thành công! Bắt đầu nạp dữ liệu mẫu...');
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync('123456', salt);

    // 1. NẠP USERS
    const mockUsers = [{
        oldId: 1,
        name: "La Thuy",
        email: "thuy@gmail.com",
        phone: "0934657867",
        birthday: "1998-05-11",
        gender: true,
        type: "ADMIN",
        address: "Long Xuyên, An Giang",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300"
      },
      {
        oldId: 2,
        name: "Nguyễn Phong Kha",
        email: "kha9x0159@gmail.com",
        phone: "0909876987",
        birthday: "1998-05-11",
        gender: true,
        type: "CLIENT",
        address: "191A Trường Chinh, Quận 12, TP.HCM",
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300"
      },
      {
        oldId: 3,
        name: "Nguyễn Phong Hào",
        email: "hao9x0159@gmail.com",
        phone: "0909876967",
        birthday: "1998-05-10",
        gender: true,
        type: "CLIENT",
        address: "Quận 1, TP. Hồ Chí Minh",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300"
      },
      {
        oldId: 4,
        name: "Trần Ngọc Ánh",
        email: "anh.tran@gmail.com",
        phone: "0912345678",
        birthday: "2000-08-20",
        gender: false,
        type: "CLIENT",
        address: "Hải Châu, Đà Nẵng",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300"
      },
      {
        oldId: 5,
        name: "Lê Minh Tuấn",
        email: "tuan.le@gmail.com",
        phone: "0987654321",
        birthday: "1995-12-01",
        gender: true,
        type: "ADMIN",
        address: "Ninh Kiều, Cần Thơ",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300"
      }
    ];

    const userMap = {};
    for (const u of mockUsers) {
      const {
        oldId,
        ...userData
      } = u;
      const [user] = await User.findOrCreate({
        where: {
          email: userData.email
        },
        defaults: {
          ...userData,
          password: hashedPassword
        }
      });
      userMap[oldId] = user.id;
    }
    console.log('✅ Đã nạp xong 5 Users');

    // 2. NẠP LOCATIONS
    const mockLocations = [{
        oldId: 1,
        name: "Khu du lịch sinh thái Hồng Hào",
        province: "Bến Tre",
        country: "Việt Nam",
        valueate: 8,
        image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800"
      },
      {
        oldId: 2,
        name: "Bến Ninh Kiều",
        province: "Cần Thơ",
        country: "Việt Nam",
        valueate: 9,
        image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800"
      },
      {
        oldId: 3,
        name: "Quảng trường Lâm Viên",
        province: "Đà Lạt",
        country: "Việt Nam",
        valueate: 10,
        image: "https://images.unsplash.com/photo-1558005530-a7958896ec60?w=800"
      },
      {
        oldId: 4,
        name: "Bãi biển Mỹ Khê",
        province: "Đà Nẵng",
        country: "Việt Nam",
        valueate: 9,
        image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800"
      },
      {
        oldId: 5,
        name: "Thị trấn Hoàng Hôn - Sunset Town",
        province: "Phú Quốc",
        country: "Việt Nam",
        valueate: 10,
        image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800"
      },
      {
        oldId: 6,
        name: "Bản Cát Cát",
        province: "Lào Cai - Sapa",
        country: "Việt Nam",
        valueate: 8,
        image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800"
      }
    ];

    const locationMap = {};
    for (const l of mockLocations) {
      const {
        oldId,
        ...locData
      } = l;
      const [loc] = await Location.findOrCreate({
        where: {
          name: locData.name
        },
        defaults: locData
      });
      locationMap[oldId] = loc.id;
    }
    console.log('✅ Đã nạp xong 6 Locations');

    // 3. NẠP ROOMS
    const mockRooms = [{
        oldId: 1,
        name: "Phòng Siêu Vip Pro Riverside",
        guests: 2,
        bedRoom: 1,
        bath: 1,
        description: "Khách sạn view sông tuyệt đẹp, không gian thoáng đãng, đầy đủ tiện nghi cao cấp.",
        price: 450000,
        elevator: false,
        hotTub: true,
        pool: true,
        indoorFireplace: false,
        dryer: true,
        gym: false,
        kitchen: true,
        wifi: true,
        heating: true,
        cableTV: true,
        oldLocationId: 1,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
      },
      {
        oldId: 2,
        name: "Homestay Vườn Dừa Bến Tre",
        guests: 4,
        bedRoom: 2,
        bath: 2,
        description: "Trải nghiệm miền Tây sông nước yên bình, có hồ bơi ngoài trời và bếp nướng BBQ.",
        price: 650000,
        elevator: false,
        hotTub: false,
        pool: true,
        indoorFireplace: false,
        dryer: true,
        gym: false,
        kitchen: true,
        wifi: true,
        heating: false,
        cableTV: true,
        oldLocationId: 1,
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800"
      },
      {
        oldId: 3,
        name: "Căn hộ Penthouse Bến Ninh Kiều",
        guests: 4,
        bedRoom: 2,
        bath: 2,
        description: "Căn hộ cao cấp nhìn thẳng ra cầu đi bộ Ninh Kiều, cách chợ đêm 2 phút đi bộ.",
        price: 850000,
        elevator: true,
        hotTub: true,
        pool: true,
        indoorFireplace: false,
        dryer: true,
        gym: true,
        kitchen: true,
        wifi: true,
        heating: true,
        cableTV: true,
        oldLocationId: 2,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800"
      },
      {
        oldId: 4,
        name: "Villa Thông Reo Đà Lạt",
        guests: 6,
        bedRoom: 3,
        bath: 3,
        description: "Biệt thự gỗ ấm cúng giữa rừng thông Đà Lạt, có lò sưởi trong nhà và sân nướng BBQ.",
        price: 1200000,
        elevator: false,
        hotTub: true,
        pool: false,
        indoorFireplace: true,
        dryer: true,
        gym: false,
        kitchen: true,
        wifi: true,
        heating: true,
        cableTV: true,
        oldLocationId: 3,
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800"
      },
      {
        oldId: 5,
        name: "Ocean Suite Resort Mỹ Khê",
        guests: 2,
        bedRoom: 1,
        bath: 1,
        description: "Phòng nghỉ dưỡng sát biển Mỹ Khê, ban công đón bình minh cực đẹp.",
        price: 950000,
        elevator: true,
        hotTub: true,
        pool: true,
        indoorFireplace: false,
        dryer: true,
        gym: true,
        kitchen: false,
        wifi: true,
        heating: true,
        cableTV: true,
        oldLocationId: 4,
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800"
      },
      {
        oldId: 6,
        name: "Bungalow Hoàng Hôn Phú Quốc",
        guests: 2,
        bedRoom: 1,
        bath: 1,
        description: "Hồ bơi vô cực ngắm trọn Cầu Hôn và pháo hoa mỗi tối tại Phú Quốc.",
        price: 1500000,
        elevator: true,
        hotTub: true,
        pool: true,
        indoorFireplace: false,
        dryer: true,
        gym: true,
        kitchen: true,
        wifi: true,
        heating: true,
        cableTV: true,
        oldLocationId: 5,
        image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800"
      }
    ];

    const roomMap = {};
    for (const r of mockRooms) {
      const {
        oldId,
        oldLocationId,
        ...roomData
      } = r;
      const [room] = await Room.findOrCreate({
        where: {
          name: roomData.name
        },
        defaults: {
          ...roomData,
          locationId: locationMap[oldLocationId]
        }
      });
      roomMap[oldId] = room.id;
    }
    console.log('✅ Đã nạp xong 6 Rooms');

    // 4. NẠP REVIEWS
    const mockReviews = [{
        content: "Phòng cực kỳ sạch sẽ, chủ nhà nhiệt tình, view đẹp đúng như hình!",
        oldRoomId: 1,
        oldUserId: 2
      },
      {
        content: "Không gian yên tĩnh, hồ bơi rộng, rất đáng tiền cho kỳ nghỉ cuối tuần.",
        oldRoomId: 1,
        oldUserId: 3
      },
      {
        content: "Ngay trung tâm Bến Ninh Kiều, đi bộ ra chợ đêm ăn uống rất tiện.",
        oldRoomId: 3,
        oldUserId: 4
      },
      {
        content: "Villa Đà Lạt buổi tối se lạnh bật lò sưởi lên cực kỳ chill!",
        oldRoomId: 4,
        oldUserId: 2
      }
    ];

    for (const rv of mockReviews) {
      await Review.findOrCreate({
        where: {
          content: rv.content,
          roomId: roomMap[rv.oldRoomId],
          userId: userMap[rv.oldUserId]
        }
      });
    }
    console.log('✅ Đã nạp xong 4 Reviews');

    // 5. NẠP TICKETS (BOOKINGS)
    const mockTickets = [{
        checkIn: "2026-05-11T14:00:00.000Z",
        checkOut: "2026-05-15T12:00:00.000Z",
        oldUserId: 2,
        oldRoomId: 1
      },
      {
        checkIn: "2026-06-01T14:00:00.000Z",
        checkOut: "2026-06-04T12:00:00.000Z",
        oldUserId: 3,
        oldRoomId: 3
      },
      {
        checkIn: "2026-07-10T14:00:00.000Z",
        checkOut: "2026-07-12T12:00:00.000Z",
        oldUserId: 2,
        oldRoomId: 4
      }
    ];

    for (const t of mockTickets) {
      await Ticket.findOrCreate({
        where: {
          userId: userMap[t.oldUserId],
          roomId: roomMap[t.oldRoomId],
          checkIn: new Date(t.checkIn),
          checkOut: new Date(t.checkOut)
        }
      });
    }
    console.log('✅ Đã nạp xong 3 Tickets');

    console.log('🎉 HOÀN TẤT NẠP TOÀN BỘ DỮ LIỆU MẪU LÊN TIDB!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi khi nạp dữ liệu:', error);
    process.exit(1);
  }
};

seedData();