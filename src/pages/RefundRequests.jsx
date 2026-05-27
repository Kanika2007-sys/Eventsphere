import React from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function RefundRequests() {

  const {
    refunds,
    updateRefundStatus
  } = useApp();

  return (

    <div className="space-y-6">

      {/* Heading */}
      <div>

        <h1 className="text-3xl font-bold tracking-tight text-foreground">

          Refund Requests

        </h1>

        <p className="text-slate-500 dark:text-slate-400 mt-2">

          Manage attendee refund requests and disputes.

        </p>

      </div>

      {/* Table Card */}
      <Card>

        <CardContent className="p-0">

          <Table>

            {/* Header */}
            <TableHeader>

              <TableRow>

                <TableHead>
                  Request ID
                </TableHead>

                <TableHead>
                  Attendee & Event
                </TableHead>

                <TableHead>
                  Amount
                </TableHead>

                <TableHead>
                  Reason
                </TableHead>

                <TableHead>
                  Status
                </TableHead>

                <TableHead className="text-right">
                  Actions
                </TableHead>

              </TableRow>

            </TableHeader>

            {/* Body */}
            <TableBody>

              {refunds.map((refund) => (

                <TableRow key={refund.id}>

                  {/* Refund ID */}
                  <TableCell className="font-mono text-xs text-slate-500">

                    {refund.id}

                  </TableCell>

                  {/* Attendee */}
                  <TableCell>

                    <div className="font-medium text-foreground">

                      {refund.attendee}

                    </div>

                    <div className="text-xs text-slate-500">

                      {refund.event}

                    </div>

                  </TableCell>

                  {/* Amount */}
                  <TableCell className="font-medium">

                    ₹{refund.amount}

                  </TableCell>

                  {/* Reason */}
                  <TableCell
                    className="max-w-[220px] truncate text-sm"
                    title={refund.reason}
                  >

                    {refund.reason}

                  </TableCell>

                  {/* Status */}
                  <TableCell>

                    <Badge
                      variant={
                        refund.status === 'Approved'
                          ? 'success'
                          : refund.status === 'Rejected'
                          ? 'danger'
                          : 'warning'
                      }
                    >

                      {refund.status}

                    </Badge>

                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right">

                    {refund.status === 'Pending' ? (

                      <div className="flex justify-end gap-2">

                        {/* Approve */}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            updateRefundStatus(
                              refund.id,
                              'Approved'
                            )
                          }
                          className="h-8 border-green-500 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 gap-1"
                        >

                          <Check className="w-4 h-4" />

                          Approve

                        </Button>

                        {/* Reject */}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            updateRefundStatus(
                              refund.id,
                              'Rejected'
                            )
                          }
                          className="h-8 border-red-500 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 gap-1"
                        >

                          <X className="w-4 h-4" />

                          Reject

                        </Button>

                      </div>

                    ) : (

                      <span className="text-xs text-slate-400">

                        Processed

                      </span>

                    )}

                  </TableCell>

                </TableRow>

              ))}

              {/* Empty State */}
              {refunds.length === 0 && (

                <TableRow>

                  <TableCell
                    colSpan={6}
                    className="text-center py-8 text-slate-500"
                  >

                    No refund requests found.

                  </TableCell>

                </TableRow>

              )}

            </TableBody>

          </Table>

        </CardContent>

      </Card>

    </div>
  );
}