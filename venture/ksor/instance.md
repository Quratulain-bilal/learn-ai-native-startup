---
format: 2
name: ledger-desk
title: Ledger Desk Knowledge Record
description: Approved bookkeeping rules for Ledger Desk — what counts as a business expense, when a month closes, and how outstanding payments, stock and profit are handled for small retail shops.
toolchain:
  requires: ">=0.0.61"
  scaffolded: "0.0.61"
database:
  dsn_env: KSOR_DB_URL
---

This record is authoritative for the bookkeeping rules Ledger Desk applies to
small retail shops (curtain and fabric stores and similar businesses). It
covers expense classification, month-close procedure, outstanding payments,
stock handling and profit calculation. It does not cover tax filing, payroll
or legal compliance.

The domain expert owns every rule in this record. No rule reaches the AI
Worker until the expert approves it. When a rule here disagrees with anything
the AI remembers, this record wins.
