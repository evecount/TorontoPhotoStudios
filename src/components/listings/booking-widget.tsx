'use client';

import { useState } from 'react';
import { addDays, format } from 'date-fns';
import { Calendar as CalendarIcon, Users, MessageSquare } from 'lucide-react';
import type { DateRange } from 'react-day-picker';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import type { Listing } from '@/lib/types';
import Link from 'next/link';

interface BookingWidgetProps {
    listing: Listing;
}

export default function BookingWidget({ listing }: BookingWidgetProps) {
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 4),
  });
  const [guests, setGuests] = useState(2);

  const duration = date && date.from && date.to ? (date.to.getTime() - date.from.getTime()) / (1000 * 3600 * 24) : 0;
  const totalCost = duration * listing.pricePerNight;

  return (
    <Card className="shadow-xl">
      <CardHeader>
        <p className="text-2xl font-bold">
          ${listing.pricePerNight} <span className="text-base font-normal text-muted-foreground">/ night</span>
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label>Dates</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                id="date"
                variant={'outline'}
                className={cn(
                  'w-full justify-start text-left font-normal',
                  !date && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date?.from ? (
                  date.to ? (
                    <>
                      {format(date.from, 'LLL dd, y')} - {format(date.to, 'LLL dd, y')}
                    </>
                  ) : (
                    format(date.from, 'LLL dd, y')
                  )
                ) : (
                  <span>Pick a date</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={date?.from}
                selected={date}
                onSelect={setDate}
                numberOfMonths={1}
                disabled={(day) => day < new Date(new Date().setHours(0,0,0,0))}
              />
            </PopoverContent>
          </Popover>
        </div>
        <div>
          <Label htmlFor="guests">Guests</Label>
          <Input
            id="guests"
            type="number"
            min="1"
            max={listing.maxGuests}
            value={guests}
            onChange={(e) => setGuests(Math.min(listing.maxGuests, parseInt(e.target.value) || 1))}
          />
        </div>
        <Button className="w-full text-lg h-12">Reserve</Button>
        <p className="text-center text-sm text-muted-foreground">You won't be charged yet</p>
        <Separator />
        <div className="space-y-2 text-sm">
            <div className="flex justify-between">
                <span>${listing.pricePerNight} x {duration} nights</span>
                <span>${totalCost}</span>
            </div>
             <div className="flex justify-between">
                <span>Service fee</span>
                <span>${(totalCost * 0.1).toFixed(0)}</span>
            </div>
        </div>
        <Separator />
         <div className="flex justify-between font-bold text-base">
            <span>Total</span>
            <span>${(totalCost * 1.1).toFixed(0)}</span>
        </div>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2">
        <Button variant="outline" className="w-full" asChild>
          <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer">
            <MessageSquare className="mr-2 h-4 w-4" /> Chat with host
          </a>
        </Button>
        <p className="text-xs text-muted-foreground self-center">By booking, you agree to the <Link href="#" className="underline">Terms & Conditions</Link> and <Link href="#" className="underline">Liability Waiver</Link>.</p>
      </CardFooter>
    </Card>
  );
}
