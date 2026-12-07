# Subnet Calculator

A browser-based IPv4 subnet calculator. Enter an IP address and a prefix length, and it returns the subnet mask, network address, broadcast address, usable host range, and host count.

**Live demo:** https://gbrewer3.github.io/subnet-calculator/

![Subnet calculator screenshot](screenshot.png)

## Features

- Validates the IP address and prefix length and shows a clear error message
- Calculates subnet mask, network address, and broadcast address
- Shows the first and last usable host and the total number of usable hosts
- Handles the /31 (point-to-point) and /32 (single host) edge cases

## How to use

1. Enter an IPv4 address, like `192.168.1.10`
2. Enter a prefix length from 0 to 32, like `24`
3. Click **Calculate**

## Example

Input: `172.16.50.20` with prefix `20`

| Field | Result |
| --- | --- |
| Subnet mask | 255.255.240.0 |
| Network address | 172.16.48.0 |
| Broadcast address | 172.16.63.255 |
| Usable range | 172.16.48.1 to 172.16.63.254 |
| Usable hosts | 4,094 |

## How it works

An IPv4 address is a 32-bit number, so the calculator converts the address to an integer and uses bitwise operators on it:

- The mask is built by shifting a row of ones left by the number of host bits
- Network address = IP AND mask
- Broadcast address = network OR the inverted mask
- Usable hosts = 2^(host bits) - 2

## Built with

HTML, CSS, and vanilla JavaScript. No frameworks or libraries.

## What I learned

- Working with bitwise operators in JavaScript
- Validating user input with regular expressions
- Subnetting concepts from my CCNA studies, applied in code
- Using Git and GitHub for version control and deployment