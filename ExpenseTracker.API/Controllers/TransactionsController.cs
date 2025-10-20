using ExpenseTracker.API.DTOs;
using ExpenseTracker.API.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace ExpenseTracker.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TransactionsController(ITransactionsService transactionService) : ControllerBase
    {

        [HttpGet("All")]
        public IActionResult GetAll()
        {
            //var nameIdentifierClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            //if (string.IsNullOrEmpty(nameIdentifierClaim))
            //    return BadRequest("Could not get the user id");

            //if (!int.TryParse(nameIdentifierClaim, out int userId))
            //    return BadRequest();

            //var allTransactions = transactionService.GetAll(userId);

            var allTransactions = transactionService.GetAll(1);
            return Ok(allTransactions);
        }

        [HttpGet("Details/{id}")]
        public IActionResult Get(int id)
        {
            var transactionDb = transactionService.GetById(id);
            if (transactionDb == null)
                return NotFound();

            return Ok(transactionDb);
        }

        [HttpPost("Create")]
        public IActionResult CreateTransaction([FromBody] PostTransactionDto payload)
        {
            //var nameIdentifierClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            //if (string.IsNullOrEmpty(nameIdentifierClaim))
            //return BadRequest("Could not get the user id");

            //if (!int.TryParse(nameIdentifierClaim, out int userId))
            //return BadRequest();

            var userId = 1;
            var newTrasaction = transactionService.Add(payload, userId);
            return Ok(newTrasaction);
        }

        [HttpPut("Update/{id}")]
        public IActionResult UpdateTransaction(int id, [FromBody] PutTransactionDto payload)
        {
            var updatedTransaction = transactionService.Update(id, payload);
            if (updatedTransaction == null)
                return NotFound();

            return Ok(updatedTransaction);
        }

        [HttpDelete("Delete/{id}")]
        public IActionResult DeleteTransaction(int id)
        {
            transactionService.Delete(id);
            return Ok();
        }
    }
}
