const request = require('supertest');
const { app, server } = require('./app');
const tasksModule = require('./tasks');

describe('Tasks API', () => {
  beforeEach(() => {
    tasksModule.resetTasks();
  });

  afterAll(() => {
    server.close();
  });

  // Test 1: Add a task
  test('should add a new task', (done) => {
    const newTask = { title: 'Buy groceries' };
    
    request(app)
      .post('/api/tasks')
      .send(newTask)
      .expect(201)
      .expect((res) => {
        expect(res.body).toHaveProperty('id');
        expect(res.body.title).toBe('Buy groceries');
        expect(res.body.completed).toBe(false);
      })
      .end(done);
  });

  // Test 2: Should not add task with empty title
  test('should not add task with empty title', (done) => {
    const invalidTask = { title: '' };
    
    request(app)
      .post('/api/tasks')
      .send(invalidTask)
      .expect(400)
      .expect((res) => {
        expect(res.body).toHaveProperty('error');
      })
      .end(done);
  });

  // Test 3: Delete a task
  test('should delete a task by id', (done) => {
    // First add a task
    tasksModule.addTask('Test task');
    
    request(app)
      .delete('/api/tasks/1')
      .expect(204)
      .end((err) => {
        if (err) return done(err);
        
        // Verify it's deleted
        request(app)
          .get('/api/tasks')
          .expect(200)
          .expect((res) => {
            expect(res.body.length).toBe(0);
          })
          .end(done);
      });
  });

  // Test 4: Mark a task as completed
  test('should complete a task', (done) => {
    tasksModule.addTask('Complete me');
    
    request(app)
      .patch('/api/tasks/1')
      .expect(200)
      .expect((res) => {
        expect(res.body.completed).toBe(true);
        expect(res.body).toHaveProperty('completedAt');
      })
      .end(done);
  });

  // Test 5: List all tasks
  test('should list all tasks with correct state', (done) => {
    tasksModule.addTask('Task 1');
    tasksModule.addTask('Task 2');
    tasksModule.completeTask(1);
    
    request(app)
      .get('/api/tasks')
      .expect(200)
      .expect((res) => {
        expect(res.body.length).toBe(2);
        expect(res.body[0].completed).toBe(true);
        expect(res.body[1].completed).toBe(false);
        expect(res.body[0].title).toBe('Task 1');
        expect(res.body[1].title).toBe('Task 2');
      })
      .end(done);
  });

  // Test 6: Delete non-existent task
  test('should return 404 when deleting non-existent task', (done) => {
    request(app)
      .delete('/api/tasks/999')
      .expect(404)
      .expect((res) => {
        expect(res.body).toHaveProperty('error');
      })
      .end(done);
  });

  // Test 7: Health check
  test('should respond to health check', (done) => {
    request(app)
      .get('/health')
      .expect(200)
      .expect((res) => {
        expect(res.body.status).toBe('OK');
      })
      .end(done);
  });
});
