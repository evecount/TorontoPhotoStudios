'use client';

import { format, addDays } from 'date-fns';
import { Calendar as CalendarIcon, Users } from 'lucide-react';
import type { DateRange } from 'react-day-picker';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface FilterBarProps {
  dateRange: DateRange | undefined;
  onDateChange: (dateRange: DateRange | undefined) => void;
  capacity: number;
  onCapacityChange: (capacity: number) => void;
}

export default function FilterBar({ dateRange, onDateChange, capacity, onCapacityChange }: FilterBarProps) {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-4 p-4 rounded-lg bg-card border shadow-sm">
      <div className="flex-1 w-full md:w-auto">
        <Label className="sr-only">Dates</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              id="date"
              variant={'outline'}
              className={cn(
                'w-full justify-start text-left font-normal',
                !dateRange && 'text-muted-foreground'
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {dateRange?.from ? (
                dateRange.to ? (
                  <>
                    {format(dateRange.from, 'LLL dd, y')} - {format(dateRange.to, 'LLL dd, y')}
                  </>
                ) : (
                  format(dateRange.from, 'LLL dd, y')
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
              defaultMonth={dateRange?.from}
              selected={dateRange}
              onSelect={onDateChange}
              numberOfMonths={2}
              disabled={(day) => day < new Date(new Date().setHours(0,0,0,0))}
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="w-full md:w-auto md:max-w-xs">
        <Label htmlFor="capacity" className="sr-only">Capacity</Label>
        <div className="relative">
          <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="capacity"
            type="number"
            min="1"
            placeholder="Capacity"
            className="pl-9"
            value={capacity}
            onChange={(e) => onCapacityChange(Math.max(1, parseInt(e.target.value) || 1))}
          />
        </div>
      </div>
       <Button className="w-full md:w-auto">Search</Button>
    </div>
  );
}

    