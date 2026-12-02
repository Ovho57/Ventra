# VENTRA — Core Features and Workflows

**Document ID:** VEN-DOC-005  
**Version:** 0.1  
**Status:** Draft  
**Last updated:** 2026-12-02

## 1. Dashboard

**Purpose:** Give an authorised user a useful overview of the business.

Potential contents:
- Orders requiring attention.
- Recent sales and expenses.
- Low-stock alerts.
- Recent activity.
- Shortcuts to common tasks.

The dashboard should show the date range and source of each summary. It should not display invented sample figures as real business data.

## 2. Order management

**Purpose:** Help a business record and follow customer requests.

Proposed workflow:
1. Create an order.
2. Add products or service items, quantities, and agreed prices.
3. Add customer details if needed.
4. Review the order.
5. Save it with an initial status.
6. Update its status as work progresses.
7. Mark it complete or cancelled with an appropriate record.

Possible statuses: Draft, Confirmed, In progress, Ready, Completed, and Cancelled. The final set must fit the chosen business segment.

## 3. Inventory management

**Purpose:** Maintain a useful record of products and supplies.

Proposed capabilities:
- Create and edit items.
- Record units and current quantities.
- Record stock received, used, sold, or corrected.
- Set low-stock thresholds.
- Review stock movement history.

Stock changes should be traceable. The product must define whether an order reserves stock or reduces stock only when completed.

## 4. Sales and expenses

**Purpose:** Keep operational money records together.

Proposed capabilities:
- Record a sale and its payment status.
- Record an expense and category.
- Store date, amount, currency, and optional notes.
- Link sales to orders where appropriate.
- Review summaries for a selected period.

VENTRA should clearly distinguish cash received from amounts merely invoiced or owed.

## 5. Customer management

**Purpose:** Make relevant customer information easier to retrieve.

Proposed capabilities:
- Store only necessary customer details.
- View related orders.
- Record relevant notes with appropriate access controls.
- Correct or remove information according to the data policy.

## 6. Reports

**Purpose:** Turn recorded operational data into understandable summaries.

Potential reports:
- Sales by period.
- Expenses by category.
- Orders by status.
- Best-selling items, where item data is reliable.
- Stock movement.

Reports must explain what is included and avoid presenting incomplete records as definitive financial statements.

## 7. Connected workflows

The product should reduce duplicate entry while keeping users informed.

Example: when an order is marked completed, VENTRA may create or update the corresponding sales record and apply the configured stock movement. The exact behaviour must be explicit, tested, and reversible through traceable corrections.

## 8. Feature prioritisation

Initial priority:
1. Business workspace and access control.
2. Basic dashboard.
3. Orders.
4. Inventory.
5. Sales and expenses.
6. Customers.
7. Basic reports.

This order is provisional and may change after user research.
