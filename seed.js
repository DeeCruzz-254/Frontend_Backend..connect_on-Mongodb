const {connectDB,mongoose} = require('./db');
const {User} = require('./Models/User');
const {Task} = require('./Models/Task');


async function main()
 {
    await connectDB();
    // Clear existing data
    await User.deleteMany({});
    await Task.deleteMany({});

    await User.insertMany(
        [
        {name: 'Alice Mbitau', email:"alice@example.com", role: 'admin'},
        {name: 'Bob Njoroge', email:"bobby@eaxample.com", },]
    );

    await Task.insertMany(
        [
            {title: 'Setup project repository', status: 'completed', owner: 'Alice Mbitau'},
            {title: 'Design database schema', status: 'in-progress', owner: 'Bob Njoroge'},
        ]
    );
    console.log('Database seeded successfully');
    mongoose.disconnect();
}

main();
    