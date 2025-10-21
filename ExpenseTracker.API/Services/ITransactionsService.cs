using ExpenseTracker.API.DTOs;
using ExpenseTracker.API.Models;

namespace ExpenseTracker.API.Services
{
    public interface ITransactionsService
    {
        List<Transaction> GetAll(int userId);
        Transaction? GetById(int id);
        Transaction Add(CreateTransactionDto transaction, int userId);
        Transaction? Update(int id, UpdateTransactionDto transaction);
        void Delete(int id);
    }
}
