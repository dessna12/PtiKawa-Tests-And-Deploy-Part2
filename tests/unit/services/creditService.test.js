const { recharge } =require('@src/services/creditService.js')
const fileDB=require('@src/utils/fileDB.js')

jest.mock('@src/utils/fileDB.js');

describe('recharge', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should add credit to a user when user exists', async () => {
    const fakeUsers = [{ id: 1, credit: 10 }];
    fileDB.readData.mockResolvedValue(fakeUsers);
    fileDB.writeData.mockResolvedValue(); // mock but ignore return

    const result = await recharge(1, 5);

    expect(result).toBe(15);
    expect(fileDB.readData).toHaveBeenCalledWith('users.json');
    expect(fileDB.writeData).toHaveBeenCalledWith('users.json', [
      { id: 1, credit: 15 }
    ]);
  });

  it('should return null if user is not found', async () => {
    fileDB.readData.mockResolvedValue([{ id: 2, credit: 20 }]);

    const result = await recharge(1, 10);

    expect(result).toBeNull();
    expect(fileDB.writeData).not.toHaveBeenCalled();
  });

  it('should handle zero credit addition', async () => {
    const fakeUsers = [{ id: 3, credit: 50 }];
    fileDB.readData.mockResolvedValue(fakeUsers);
    fileDB.writeData.mockResolvedValue();

    const result = await recharge(3, 0);

    expect(result).toBe(50);
    expect(fileDB.writeData).toHaveBeenCalledWith('users.json', [
      { id: 3, credit: 50 }
    ]);
  });

  it('should work with decimal credit', async () => {
    const fakeUsers = [{ id: 4, credit: 12.5 }];
    fileDB.readData.mockResolvedValue(fakeUsers);
    fileDB.writeData.mockResolvedValue();

    const result = await recharge(4, 7.5);

    expect(result).toBe(20);
  });
});
